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

// Perceptual volume taper. Lavalink applies a LINEAR gain (volume 10 = 10% of
// the amplitude), but loudness is perceived roughly logarithmically, so a bare
// 10% still sounds loud. The user always picks, stores and sees a percent
// (0-100); the player is driven at a square-law gain so the slider matches the
// ear: 100 -> 100, 50 -> 25, 25 -> ~6, 10 -> 1, 0 -> 0. Raise EXP to make the
// low end quieter (steeper), lower it (towards 1) to get closer to linear.

const EXP = 2;

/** User percent (0-100, perceptual) -> Lavalink gain to send to the node. */
export function perceptualVolume(percent: number): number {
	const p = Math.min(100, Math.max(0, Number(percent) || 0));
	return Math.round(Math.pow(p / 100, EXP) * 100);
}

/** Inverse: Lavalink gain -> the user percent to display (0-100). */
export function volumeToPercent(gain: number): number {
	const g = Math.min(100, Math.max(0, Number(gain) || 0));
	return Math.round(Math.pow(g / 100, 1 / EXP) * 100);
}
