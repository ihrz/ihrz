import { describe, expect, test } from "bun:test";
import { TextInputStyle } from "discord.js";

import { iHorizonModalBuilder } from "../../src/core/functions/modalHelper.ts";

// The text inputs of a built modal, as sent to Discord.
function textInputs(modal: ReturnType<typeof iHorizonModalBuilder>) {
	// Already the API payload.
	return (
		modal as unknown as {
			components: {
				component: { min_length?: number; max_length?: number };
			}[];
		}
	).components.map((label) => label.component);
}

describe("modal text inputs", () => {
	test("no hidden minimum length when the field sets none", () => {
		const [input] = textInputs(
			iHorizonModalBuilder({
				customId: "m",
				title: "t",
				deferUpdate: false,
				fields: [
					{
						customId: "prize",
						label: "Prize",
						style: TextInputStyle.Short,
						required: true,
						maxLength: 64
					}
				]
			})
		);
		expect(input.min_length).toBeUndefined();
		expect(input.max_length).toBe(64);
	});

	test('the /gw go duration accepts two characters ("1h")', () => {
		const [input] = textInputs(
			iHorizonModalBuilder({
				customId: "gw_go_modal_duration",
				title: "t",
				deferUpdate: false,
				fields: [
					{
						customId: "duration",
						label: "Duration",
						style: TextInputStyle.Short,
						required: true,
						minLength: 2,
						maxLength: 32
					}
				]
			})
		);
		expect(input.min_length).toBe(2);
	});

	test("no hidden 20-character maximum when the field sets none", () => {
		const [input] = textInputs(
			iHorizonModalBuilder({
				customId: "m",
				title: "t",
				deferUpdate: false,
				fields: [
					{
						customId: "value",
						label: "Value",
						style: TextInputStyle.Short,
						required: true,
						minLength: 1
					}
				]
			})
		);
		expect(input.max_length).toBeUndefined();
		expect(input.min_length).toBe(1);
	});

	test("file upload: optional unless asked, images only when told so", () => {
		const modal = iHorizonModalBuilder({
			customId: "m",
			title: "t",
			deferUpdate: false,
			fields: [
				{
					type: "file_upload",
					customId: "image_file",
					label: "Or send an image",
					description: "PNG",
					fileTypes: ["image"]
				},
				{
					type: "file_upload",
					customId: "proof",
					label: "Proof",
					required: true,
					maxFiles: 3
				}
			]
		});
		const uploads = (
			modal.components as unknown as {
				component: Record<string, unknown>;
			}[]
		).map((c) => c.component);
		expect(uploads[0]).toMatchObject({
			type: 19,
			custom_id: "image_file",
			required: false,
			min_values: 0,
			max_values: 1,
			file_types: ["image"]
		});
		expect(uploads[1]).toMatchObject({
			required: true,
			min_values: 1,
			max_values: 3
		});
		expect(uploads[1].file_types).toBeUndefined();
	});
});
