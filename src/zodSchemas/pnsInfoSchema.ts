import { z } from 'zod';

export const SchemaPNS = z.object({
	status: z.object({
		label: z.string(),
		value: z.string(),
	}),
	nip: z.string().optional().nullable(),
	pangkat: z
		.object({
			label: z.string(),
			value: z.string(),
		})
		.optional()
		.nullable(),
	golongan: z
		.object({
			label: z.string(),
			value: z.string(),
		})
		.optional()
		.nullable(),
	jabatan: z.string().nullable(),
});

export type SchemaPNSType = z.infer<typeof SchemaPNS>;
