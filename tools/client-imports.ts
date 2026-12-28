/*
・ iHorizon Discord Bot (https://gitlab.com/ihrz/ihrz)

・ Licensed under the Attribution-NonCommercial-ShareAlike 4.0 International (CC-BY-NC-SA-4.0)

	・   Under the following terms:

		・ Attribution — You must give appropriate credit, provide a link to the license, and indicate if changes were made. You may do so in any reasonable manner, but not in any way that suggests the licensor endorses you or your use.

		・ NonCommercial — You may not use the material for commercial purposes.

		・ ShareAlike — If you remix, transform, or build upon the material, you must distribute your contributions under the same license as the original.

		・ No additional restrictions — You may not apply legal terms or technological measures that legally restrict others from doing anything the license permits.


・ Mainly developed by Kisakay (https://gitlab.com/Kisakay)

・ Copyright © 2020-2026 iHorizon
*/

// client.* dependency-injection tool (hot-reload Part 1, see
// guide/HOT_RELOAD_ROLLING_DEPLOY.md). Commands/events/components must reach
// shared logic through the injected client (client.func.* / client.modules.*,
// or interaction.client.* / message.client.* in component handlers), NEVER by
// importing a function from a core/functions or core/modules file — so a file
// can be hot-swapped and pick up new code with nothing to re-import.
//
//   bun run tools/client-imports.ts            # dry-run (report)
//   bun run tools/client-imports.ts --apply    # rewrite the imports
//   bun run tools/client-imports.ts --check     # CI: exit 1 if any remain
//
// Conservative: a file is only rewritten when every binding is safe. It is
// SKIPPED (not a violation) when the symbol is only used at module scope (no
// client there), is a class/enum or type, or is a default+named mix — those are
// legitimate exceptions, not failures. `--check` fails only on would-rewrite
// files (a shared-function import used in a handler, i.e. a real regression).
import { Project, SyntaxKind, Node, Identifier } from "ts-morph";
import path from "node:path";
import { readdirSync, statSync, existsSync } from "node:fs";

const ROOT = process.cwd();
const check = process.argv.includes("--check");
const apply = process.argv.includes("--apply") && !check;
const rawTargets = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const targets = rawTargets.length
	? rawTargets
	: ["src/Interaction", "src/Events"];

function walk(abs: string, out: string[]) {
	if (!existsSync(abs)) return;
	const st = statSync(abs);
	if (st.isDirectory()) {
		for (const e of readdirSync(abs)) walk(path.join(abs, e), out);
	} else if (abs.endsWith(".ts")) out.push(abs);
}
const targetFiles: string[] = [];
for (const t of targets) {
	walk(path.isAbsolute(t) ? t : path.join(ROOT, t), targetFiles);
}

const project = new Project({
	tsConfigFilePath: path.join(ROOT, "tsconfig.json")
});

function mapSpecifier(
	spec: string
): { ns: "func" | "modules"; key: string } | null {
	const m = spec.match(/core\/(functions|modules)\/(.+)$/);
	if (!m) return null;
	const ns = m[1] === "functions" ? "func" : "modules";
	const key = m[2].replace(/\.(js|ts)$/, "").split("/")[0];
	return { ns, key };
}

// Expression to reach the bot client from a reference's scope: "client" (a
// client param), else "<interaction>.client", else "<message>.client", else
// null (unreachable here → skip, a legitimate module-scope exception). The
// global Client augmentation types interaction.client.func / .modules.
function accessorFor(node: Node): string | null {
	let n: Node | undefined = node.getParent();
	let interaction: string | null = null;
	let message: string | null = null;
	while (n) {
		if (
			Node.isFunctionDeclaration(n) ||
			Node.isArrowFunction(n) ||
			Node.isMethodDeclaration(n) ||
			Node.isFunctionExpression(n)
		) {
			const params = (
				n as unknown as { getParameters(): { getName(): string }[] }
			).getParameters();
			for (const p of params) {
				const nm = p.getName();
				if (nm === "client") return "client";
				if (!interaction && /interaction/i.test(nm)) interaction = nm;
				if (!message && nm === "message") message = nm;
			}
		}
		n = n.getParent();
	}
	if (interaction) return `${interaction}.client`;
	if (message) return `${message}.client`;
	return null;
}

function symbolKind(idNode: Node): "type" | "value" | "unsafe" | "unknown" {
	const sym = idNode.getSymbol();
	if (!sym) return "unknown";
	const target = sym.getAliasedSymbol() ?? sym;
	const decls = target.getDeclarations();
	if (!decls.length) return "unknown";
	const kinds = decls.map((d) => d.getKind());
	if (
		kinds.every(
			(k) =>
				k === SyntaxKind.InterfaceDeclaration ||
				k === SyntaxKind.TypeAliasDeclaration
		)
	)
		return "type";
	if (
		kinds.some(
			(k) =>
				k === SyntaxKind.ClassDeclaration ||
				k === SyntaxKind.EnumDeclaration
		)
	)
		return "unsafe";
	if (
		kinds.some(
			(k) =>
				k === SyntaxKind.FunctionDeclaration ||
				k === SyntaxKind.VariableDeclaration
		)
	)
		return "value";
	return "unknown";
}

let edited = 0;
const skipped: { file: string; reasons: string[] }[] = [];

for (const abs of targetFiles) {
	const sf = project.getSourceFile(abs);
	if (!sf) continue;
	const rel = path.relative(ROOT, abs);

	type Rewrite = { node: Node; text: string };
	type ImpPlan = {
		imp: import("ts-morph").ImportDeclaration;
		removeWholeImport: boolean;
		removeSpecs: import("ts-morph").ImportSpecifier[];
	};
	const rewrites: Rewrite[] = [];
	const impPlans: ImpPlan[] = [];
	const reasons: string[] = [];

	for (const imp of sf.getImportDeclarations()) {
		const mapped = mapSpecifier(imp.getModuleSpecifierValue());
		if (!mapped) continue;
		if (imp.isTypeOnly()) continue;
		const spec = imp.getModuleSpecifierValue();
		const { ns, key } = mapped;

		const def = imp.getDefaultImport();
		const nsImp = imp.getNamespaceImport();
		const named = imp.getNamedImports();

		const collect = (local: Identifier, suffix: string): boolean => {
			const refs = local
				.findReferencesAsNodes()
				.filter(
					(r) =>
						r.getSourceFile() === sf &&
						r.getStart() !== local.getStart()
				);
			for (const r of refs) {
				const acc = accessorFor(r);
				if (!acc) {
					reasons.push(
						`"${local.getText()}" used where client not reachable`
					);
					return false;
				}
				rewrites.push({
					node: r,
					text: `${acc}.${ns}.${key}${suffix}`
				});
			}
			return true;
		};

		if (def && (named.length || nsImp)) {
			reasons.push(`mixed default+named/namespace import from ${spec}`);
			continue;
		}
		if (def) {
			if (ns === "modules") {
				reasons.push(`default import from a module file (${spec})`);
				continue;
			}
			if (!collect(def, "")) continue;
			impPlans.push({ imp, removeWholeImport: true, removeSpecs: [] });
			continue;
		}
		if (nsImp) {
			if (!collect(nsImp, "")) continue;
			impPlans.push({ imp, removeWholeImport: true, removeSpecs: [] });
			continue;
		}

		const toRemove: import("ts-morph").ImportSpecifier[] = [];
		let keptAny = false;
		for (const s of named) {
			if (s.isTypeOnly()) {
				keptAny = true;
				continue;
			}
			const kind = symbolKind(s.getNameNode());
			if (kind === "type") {
				keptAny = true;
				continue;
			}
			if (kind !== "value") {
				reasons.push(`"${s.getName()}" from ${spec} is ${kind}`);
				keptAny = true;
				continue;
			}
			const nameNode = s.getNameNode();
			if (!Node.isIdentifier(nameNode)) {
				keptAny = true;
				continue;
			}
			const original = nameNode.getText();
			const local = s.getAliasNode() ?? nameNode;
			if (!collect(local, `.${original}`)) {
				keptAny = true;
				continue;
			}
			toRemove.push(s);
		}
		if (toRemove.length) {
			impPlans.push({
				imp,
				removeWholeImport: !keptAny,
				removeSpecs: keptAny ? toRemove : []
			});
		}
	}

	if (reasons.length) {
		skipped.push({ file: rel, reasons: [...new Set(reasons)] });
		continue;
	}
	if (!rewrites.length && !impPlans.length) continue;

	edited++;
	if (!check) {
		rewrites.sort((a, b) => b.node.getStart() - a.node.getStart());
		for (const rw of rewrites) rw.node.replaceWithText(rw.text);
		for (const p of impPlans) {
			if (p.removeWholeImport) p.imp.remove();
			else for (const s of p.removeSpecs) s.remove();
		}
		console.log(`EDIT  ${rel}  (${rewrites.length} refs)`);
		if (apply) sf.saveSync();
	} else {
		console.log(
			`VIOLATION  ${rel}  (${rewrites.length} handler-scope refs)`
		);
	}
}

if (check) {
	if (edited > 0) {
		console.error(
			`\ncheck:client-imports FAILED — ${edited} file(s) import a shared function used in a handler.\n` +
				`Reach it through client.func.* / client.modules.* (or interaction.client.* in a component) instead,\n` +
				`or run: bun run tools/client-imports.ts --apply`
		);
		process.exit(1);
	}
	console.log("check:client-imports OK — no handler-scope file-imports.");
} else {
	console.log(
		`\n${apply ? "APPLIED" : "DRY-RUN"}: ${edited} file(s) edited, ${skipped.length} skipped (module-scope / class / mixed — legitimate exceptions).`
	);
}
