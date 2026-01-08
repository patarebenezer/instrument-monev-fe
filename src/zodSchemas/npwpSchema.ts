import { z } from 'zod';

export const npwpSchema = z.object({
	patchNpwp: z.object({ data: z.instanceof(Blob) }).optional(),
	npwp: z.string().optional(),
});

export type NPWPSchemaType = z.infer<typeof npwpSchema>;
