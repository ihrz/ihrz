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

/**
 * Map whose entries expire, with the ability to wait for a key that has not
 * been written yet (gateway events and audit entries can arrive in any order).
 */
export class ExpiringStore<T> {
	private readonly entries = new Map<
		string,
		{ value: T; expiresAt: number }
	>();
	private readonly waiters = new Map<string, Set<(value: T) => void>>();

	constructor(private readonly ttlMs: number) {}

	set(key: string, value: T): void {
		this.entries.set(key, { value, expiresAt: Date.now() + this.ttlMs });
		const waiting = this.waiters.get(key);
		if (!waiting) return;
		this.waiters.delete(key);
		for (const resolve of waiting) resolve(value);
	}

	get(key: string): T | undefined {
		const entry = this.entries.get(key);
		if (!entry) return undefined;
		if (entry.expiresAt <= Date.now()) {
			this.entries.delete(key);
			return undefined;
		}
		return entry.value;
	}

	has(key: string): boolean {
		return this.get(key) !== undefined;
	}

	delete(key: string): void {
		this.entries.delete(key);
	}

	wait(key: string, timeoutMs: number): Promise<T | undefined> {
		const current = this.get(key);
		if (current !== undefined) return Promise.resolve(current);

		return new Promise((resolve) => {
			let waiting = this.waiters.get(key);
			if (!waiting) {
				waiting = new Set();
				this.waiters.set(key, waiting);
			}
			const done = (value: T | undefined) => {
				clearTimeout(timer);
				waiting.delete(done);
				if (waiting.size === 0 && this.waiters.get(key) === waiting) {
					this.waiters.delete(key);
				}
				resolve(value);
			};
			const timer = setTimeout(() => done(undefined), timeoutMs);
			waiting.add(done);
		});
	}

	sweep(now: number): void {
		for (const [key, entry] of this.entries) {
			if (entry.expiresAt <= now) this.entries.delete(key);
		}
	}
}
