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

export interface FunctionMetadata {
	name: string;
	parameters: ParameterMetadata[];
	returnType: string;
	filePath: string;
	typeParameters?: string[]; // Add support for generic type parameters
}

export interface ParameterMetadata {
	name: string;
	type: string;
	optional: boolean;
}

export interface FileMetadata {
	fileName: string;
	functions: FunctionMetadata[];
}

import ts from "typescript";
import path from "path";

import { existsSync, mkdirSync, writeFileSync, readdirSync } from "node:fs";
import logger from "../src/core/logger.js";
import { LICENCE_HEADER } from "./LicenceHeader.js";
import prettier from "prettier";

// Beyond this, an expanded type is written with its source name instead.
const MAX_EXPANDED_TYPE_LENGTH = 1000;

const header =
	LICENCE_HEADER +
	`

import type { DatabaseStructure } from './database_structure.d.ts';
import type { LanguageData } from './languageData.d.ts';
import type { GatewayMethod } from '../src/core/functions/apiUrlParser.js';
import { ModalOptionsBuilder } from '../src/core/functions/modalHelper.js';
import { ActionRowBuilder, ActionRowData, AnySelectMenuInteraction, APIMessageTopLevelComponent, APIModalInteractionResponseCallbackData, Attachment, AutocompleteInteraction, BaseGuildTextChannel, BaseGuildVoiceChannel, ButtonBuilder, ButtonInteraction, CacheType, Channel, ChatInputCommandInteraction, Client, EmbedBuilder, Guild, GuildMember, Interaction, InteractionReplyOptions, JSONEncodable, Message, MessageActionRowComponentBuilder, MessageActionRowComponentData, MessageContextMenuCommandInteraction, MessageEditOptions, MessageReplyOptions, ModalSubmitInteraction, PrimaryEntryPointCommandInteraction, Role, StringSelectMenuInteraction, TopLevelComponentData, User, UserContextMenuCommandInteraction, VoiceBasedChannel } from 'discord.js';
import { Assets } from './assets.js';
import { LangForPrompt } from '../src/core/functions/awaitingResponse.js';
import { AuthRestore_EntryType, AuthRestore_ResponseType, GuildAuthRestore, AuthRestore_ForceJoin_EntryType, AuthRestore_ForceJoin_ResponseType, AuthRestore_KeyUpdate_EntryType, AuthRestore_RoleUpdate_EntryType, Oauth2_Link_Entry } from '../src/core/functions/authRestoreHelper.ts';
import { Command } from './command.js';
import { Option } from './option.js';
import { PasswordOptions } from '../src/core/functions/random.ts';
import { command, PermissionValue } from '../src/core/functions/permissonsCalculator.ts';
import { CommunityGuildData, DetailedGuildData, GuildData } from '../src/core/functions/shard_helper.ts';
import { BatchProcessorOptions, BatchProcessorResult } from '../src/core/functions/batchProcessor.ts';
import { Sqlite } from '../src/core/database/driver/sqlite.ts';
import { Json } from '../src/core/database/driver/json.ts';
import { Memory } from '../src/core/database/driver/memory.ts';
import { Postgres } from '../src/core/database/driver/postgres.ts';
import { TrackEmbbeded } from '../src/core/functions/music_proximity.ts';
import { LavalinkNode, LyricsResult, SearchResult, Track } from "lavalink-client";
import { components } from '../src/core/functions/method.ts';
import { Player } from 'lavalink-client';
import { HandleMusicPlayOptions, SearchMusicQueryResult } from './musicPlay';
import { BannerExtension, BannerSource, BannerUrlOptions } from '../src/core/functions/bannerURL.ts';
`;
export class FunctionAnalyzer {
	private program: ts.Program;
	private typeChecker: ts.TypeChecker;
	private importedTypes: Set<string> = new Set();

	constructor(private rootDir: string) {
		this.rootDir = path.resolve(rootDir);

		const configPath = ts.findConfigFile(
			this.rootDir,
			ts.sys.fileExists,
			"tsconfig.json"
		);

		if (!configPath) {
			throw new Error("Could not find a valid 'tsconfig.json'.");
		}

		const { config } = ts.readConfigFile(configPath, ts.sys.readFile);
		const { options, fileNames } = ts.parseJsonConfigFileContent(
			config,
			ts.sys,
			path.dirname(configPath)
		);

		this.program = ts.createProgram(fileNames, options);
		this.typeChecker = this.program.getTypeChecker();
	}

	public analyzeFunctions(): FileMetadata[] {
		const sourceFiles = this.program
			.getSourceFiles()
			.filter((sourceFile) => {
				// Normalize paths for cross-platform comparison
				const normalizedFileName = path.resolve(sourceFile.fileName);
				const normalizedRootDir = path.resolve(this.rootDir);

				const isNotNodeModules =
					!sourceFile.fileName.includes("node_modules");
				// client.func only exposes the top-level files (see the
				// `functions` entry of src/core/modules/exportsManifest.ts):
				// a subfolder holds modules re-exported by one of them.
				const isTopLevel =
					path.dirname(normalizedFileName) === normalizedRootDir;

				return isNotNodeModules && isTopLevel;
			});

		// Sorted a-z (plain code point order, locale independent): the
		// program's file order follows imports and changes between runs.
		const byName = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
		const results = sourceFiles
			.map((sourceFile) => this.analyzeSourceFile(sourceFile))
			.sort((a, b) => byName(a.fileName, b.fileName));
		for (const file of results) {
			file.functions.sort((a, b) => byName(a.name, b.name));
		}
		return results;
	}

	private isNodeExported(
		node: ts.FunctionDeclaration | ts.MethodDeclaration
	): boolean {
		const modifiers = ts.getModifiers(node);
		if (!modifiers) return false;

		return modifiers.some(
			(modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword
		);
	}

	private analyzeSourceFile(sourceFile: ts.SourceFile): FileMetadata {
		const functions: FunctionMetadata[] = [];

		const visit = (node: ts.Node) => {
			if (ts.isFunctionDeclaration(node)) {
				const functionMetadata = this.analyzeFunctionNode(node);
				if (functionMetadata) {
					functions.push(functionMetadata);
				}
			}

			if (ts.isExportDeclaration(node)) {
				// `export * from "./x.js"`: every function the target exports.
				if (!node.exportClause && node.moduleSpecifier) {
					functions.push(
						...this.analyzeReExportedModule(node.moduleSpecifier)
					);
				}

				if (node.exportClause && ts.isNamedExports(node.exportClause)) {
					node.exportClause.elements.forEach((element) => {
						const symbol = this.typeChecker.getSymbolAtLocation(
							element.name
						);
						if (symbol) {
							const declarations = symbol.declarations;
							if (declarations && declarations.length > 0) {
								const decl = declarations[0];
								if (ts.isFunctionDeclaration(decl)) {
									const functionMetadata =
										this.analyzeFunctionNode(decl);
									if (functionMetadata) {
										functions.push(functionMetadata);
									}
								}
							}
						}
					});
				}
			}

			ts.forEachChild(node, visit);
		};

		ts.forEachChild(sourceFile, visit);

		// Use path.relative with normalized paths
		const relativePath = path.relative(this.rootDir, sourceFile.fileName);

		return {
			fileName: relativePath,
			functions
		};
	}

	private analyzeReExportedModule(
		moduleSpecifier: ts.Expression
	): FunctionMetadata[] {
		const moduleSymbol =
			this.typeChecker.getSymbolAtLocation(moduleSpecifier);
		if (!moduleSymbol) return [];

		const functions: FunctionMetadata[] = [];
		for (const exported of this.typeChecker.getExportsOfModule(
			moduleSymbol
		)) {
			const symbol =
				exported.flags & ts.SymbolFlags.Alias
					? this.typeChecker.getAliasedSymbol(exported)
					: exported;

			for (const decl of symbol.declarations ?? []) {
				if (!ts.isFunctionDeclaration(decl)) continue;
				const functionMetadata = this.analyzeFunctionNode(decl);
				if (functionMetadata) {
					functions.push(functionMetadata);
				}
			}
		}
		return functions;
	}

	private collectParameterImports(
		parameters: ParameterMetadata[],
		fileName: string
	): void {
		const sourceFile = this.program.getSourceFile(fileName);
		if (!sourceFile) return;

		// One walk per parameter, as before (the parameter itself is not read yet).
		parameters.forEach(() => {
			// Find type references in the source file that match our parameter type
			const visit = (node: ts.Node) => {
				ts.forEachChild(node, visit);
			};

			ts.forEachChild(sourceFile, visit);
		});
	}

	private analyzeFunctionNode(
		node: ts.FunctionDeclaration | ts.MethodDeclaration
	): FunctionMetadata | null {
		if (!this.isNodeExported(node)) {
			return null;
		}

		if (!node.name) return null;

		const signature = this.typeChecker.getSignatureFromDeclaration(node);
		if (!signature) return null;

		// Extract type parameters (generics)
		const typeParameters: string[] = [];
		if (node.typeParameters) {
			node.typeParameters.forEach((typeParam) => {
				let paramText = typeParam.name.getText();

				// Handle constraints (e.g., T extends SomeType)
				if (typeParam.constraint) {
					paramText += ` extends ${this.getFullTypeText(typeParam.constraint)}`;
				}

				// Handle default types (e.g., T = DefaultType)
				if (typeParam.default) {
					paramText += ` = ${this.getFullTypeText(typeParam.default)}`;
				}

				typeParameters.push(paramText);
			});
		}

		const parameters: ParameterMetadata[] = node.parameters.map((param) => {
			const paramType = param.type
				? this.getFullTypeText(param.type)
				: "any";

			return {
				name: param.name.getText(),
				type: paramType,
				optional: !!param.questionToken || !!param.initializer
			};
		});

		const returnType = node.type ? this.getFullTypeText(node.type) : "any";

		return {
			name: node.name.getText(),
			parameters,
			returnType,
			filePath: node.getSourceFile().fileName,
			typeParameters:
				typeParameters.length > 0 ? typeParameters : undefined
		};
	}

	private getFullTypeText(typeNode: ts.TypeNode): string {
		// Use the type checker to get the full type representation
		const type = this.typeChecker.getTypeFromTypeNode(typeNode);
		const typeString = this.typeChecker.typeToString(
			type,
			typeNode,
			ts.TypeFormatFlags.InTypeAlias |
				ts.TypeFormatFlags.NoTruncation |
				ts.TypeFormatFlags.WriteArrayAsGenericType |
				ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope
		);

		// A named type that expands to a huge structure (LanguageData is
		// `typeof enUS`: thousands of keys) is kept as written; the names
		// used by the source are imported in the generated file's header.
		if (
			typeString.length > MAX_EXPANDED_TYPE_LENGTH &&
			ts.isTypeReferenceNode(typeNode)
		) {
			return typeNode.getText();
		}

		// If the type checker gives us a more accurate representation, use it
		// Otherwise, fall back to the original text
		if (
			typeString &&
			typeString !== "any" &&
			!typeString.includes("typeof")
		) {
			return typeString;
		}

		return typeNode.getText();
	}

	public generateInterfaces(): string {
		const fileMetadata = this.analyzeFunctions();
		let output = "";

		const dirName = path.basename(this.rootDir);
		const namespaceName = this.formatNamespaceName(dirName);

		output += `declare namespace ${namespaceName} {\n`;

		// Check if we have any functions to process
		let totalFunctions = 0;
		fileMetadata.forEach(
			(file) => (totalFunctions += file.functions.length)
		);

		if (totalFunctions === 0) {
			console.warn("No exported functions found in any files!");
		}
		for (const file of fileMetadata) {
			if (file.functions.length === 0) continue; // Skip files with no functions
			output += `\n  // From ${file.fileName}\n`;

			if (file.functions.length === 1) {
				const func = file.functions[0];
				this.collectParameterImports(func.parameters, file.fileName);

				// Generate type parameters string
				const typeParamsStr =
					func.typeParameters && func.typeParameters.length > 0
						? `<${func.typeParameters.join(", ")}>`
						: "";

				const params = this.generateParameterList(func.parameters);
				const functionName = this.sanitizeIdentifier(
					path.parse(file.fileName).name
				);

				if (params.length > 80) {
					output += `  export function ${functionName}${typeParamsStr}(\n`;
					func.parameters.forEach((param, index) => {
						output += `    ${param.name}${param.optional ? "?" : ""}: ${param.type}${index < func.parameters.length - 1 ? "," : ""}\n`;
					});
					output += `  ): ${func.returnType};\n`;
				} else {
					output += `  export function ${functionName}${typeParamsStr}(${params}): ${func.returnType};\n`;
				}
			} else {
				const moduleNamespace = this.sanitizeIdentifier(
					path.parse(file.fileName).name
				);
				output += `  export namespace ${moduleNamespace} {\n`;

				for (const func of file.functions) {
					this.collectParameterImports(
						func.parameters,
						file.fileName
					);

					// Generate type parameters string
					const typeParamsStr =
						func.typeParameters && func.typeParameters.length > 0
							? `<${func.typeParameters.join(", ")}>`
							: "";

					const params = this.generateParameterList(func.parameters);
					const functionName = this.sanitizeIdentifier(func.name);

					if (params.length > 80) {
						output += `    export function ${functionName}${typeParamsStr}(\n`;
						func.parameters.forEach((param, index) => {
							output += `      ${param.name}${param.optional ? "?" : ""}: ${param.type}${index < func.parameters.length - 1 ? "," : ""}\n`;
						});
						output += `    ): ${func.returnType};\n`;
					} else {
						output += `    export function ${functionName}${typeParamsStr}(${params}): ${func.returnType};\n`;
					}
				}

				output += `  }\n`;
			}
		}

		output += `}\n\n`;
		output += `export { ${namespaceName} };\n`;

		return output;
	}

	private sanitizeIdentifier(name: string): string {
		let sanitized = name.replace(/[^a-zA-Z0-9_]/g, "_");

		if (/^\d/.test(sanitized)) {
			sanitized = "_" + sanitized;
		}

		const reservedKeywords = new Set([
			"break",
			"case",
			"catch",
			"class",
			"const",
			"continue",
			"debugger",
			"default",
			"delete",
			"do",
			"else",
			"enum",
			"export",
			"extends",
			"false",
			"finally",
			"for",
			"function",
			"if",
			"import",
			"in",
			"instanceof",
			"new",
			"null",
			"return",
			"super",
			"switch",
			"this",
			"throw",
			"true",
			"try",
			"typeof",
			"var",
			"void",
			"while",
			"with",
			"implements",
			"interface",
			"let",
			"package",
			"private",
			"protected",
			"public",
			"static",
			"yield",
			"any",
			"boolean",
			"symbol"
		]);

		if (reservedKeywords.has(sanitized)) {
			sanitized = "_" + sanitized;
		}

		return sanitized;
	}

	private generateParameterList(parameters: ParameterMetadata[]): string {
		return parameters
			.map(
				(param) =>
					`${param.name}${param.optional ? "?" : ""}: ${param.type}`
			)
			.join(", ");
	}

	private formatNamespaceName(name: string): string {
		return (
			"Client_" +
			name
				.split(/[-_]/)
				.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
				.join("")
		);
	}
}

export async function generateFunctionInterfaces(
	sourceDir: string,
	outputPath: string
): Promise<void> {
	try {
		if (!existsSync(sourceDir)) {
			throw new Error(`Source directory does not exist: ${sourceDir}`);
		}

		const analyzer = new FunctionAnalyzer(sourceDir);
		let interfaces = header + "\n";
		interfaces += analyzer.generateInterfaces();

		// Format avec Prettier
		try {
			interfaces = await prettier.format(interfaces, {
				parser: "typescript",
				endOfLine: "lf",
				tabWidth: 4,
				useTabs: true,
				semi: true,
				singleQuote: false,
				trailingComma: "none",
				bracketSpacing: true,
				arrowParens: "always"
			});
		} catch (formatterError) {
			console.warn(
				"Prettier failed, using unformatted code:",
				formatterError
			);
		}

		const outputDir = path.dirname(outputPath);
		if (!existsSync(outputDir)) {
			mkdirSync(outputDir, { recursive: true });
		}

		writeFileSync(outputPath, interfaces, "utf-8");
		logger.log(`Generated interfaces written to ${outputPath}`);
	} catch (error) {
		console.error("Error generating function interfaces:", error);
		throw error;
	}
}

// client.func.* and client.modules.* are generated the same way: a
// `typeof import()` per top-level file, so EVERY export kind (function, const,
// class) is typed accurately and the type matches the runtime. This supersedes
// the FunctionAnalyzer above for the functions file (kept for reference; no
// longer invoked). See guide/HOT_RELOAD_ROLLING_DEPLOY.md, Part 1.
//
// `unwrapDefault` mirrors the loader's `module.default || module` (functions):
// a file with a default export is reachable as client.func.<file>(...) (the
// default), otherwise the whole module namespace (client.func.<file>.<export>).
// client.modules assigns `module` (no unwrap), so it stays a plain namespace.
export async function generateDiInterface(options: {
	sourceDir: string;
	outputPath: string;
	interfaceName: string;
	importSubdir: string;
	unwrapDefault: boolean;
}): Promise<void> {
	const {
		sourceDir,
		outputPath,
		interfaceName,
		importSubdir,
		unwrapDefault
	} = options;
	if (!existsSync(sourceDir)) {
		throw new Error(`Source directory does not exist: ${sourceDir}`);
	}

	const files = readdirSync(sourceDir, { withFileTypes: true })
		.filter((entry) => entry.isFile() && entry.name.endsWith(".ts"))
		.map((entry) => entry.name.slice(0, -".ts".length))
		.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

	let body = unwrapDefault
		? 'type DiDefault<M> = M extends { default: infer D } ? D & Omit<M, "default"> : M;\n\n'
		: "";
	body += `export interface ${interfaceName} {\n`;
	for (const name of files) {
		const imp = `typeof import("../src/core/${importSubdir}/${name}.js")`;
		body += `\t"${name}": ${unwrapDefault ? `DiDefault<${imp}>` : imp};\n`;
	}
	body += "}\n";

	let out = LICENCE_HEADER + "\n\n" + body;
	try {
		out = await prettier.format(out, {
			parser: "typescript",
			endOfLine: "lf",
			tabWidth: 4,
			useTabs: true,
			semi: true,
			singleQuote: false,
			trailingComma: "none",
			bracketSpacing: true,
			arrowParens: "always"
		});
	} catch (formatterError) {
		console.warn(
			"Prettier failed, using unformatted code:",
			formatterError
		);
	}

	const outputDir = path.dirname(outputPath);
	if (!existsSync(outputDir)) {
		mkdirSync(outputDir, { recursive: true });
	}

	writeFileSync(outputPath, out, "utf-8");
	logger.log(`Generated interface written to ${outputPath}`);
}

generateDiInterface({
	sourceDir: path.join(process.cwd(), "src", "core", "functions"),
	outputPath: "./types/client_functions.d.ts",
	interfaceName: "Client_Functions",
	importSubdir: "functions",
	unwrapDefault: true
});

generateDiInterface({
	sourceDir: path.join(process.cwd(), "src", "core", "modules"),
	outputPath: "./types/client_modules.d.ts",
	interfaceName: "Client_Modules",
	importSubdir: "modules",
	unwrapDefault: false
});
