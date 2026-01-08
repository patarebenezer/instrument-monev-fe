import { z } from 'zod';

export const rekeningSchema = z.object({
	patchBank: z.object({ data: z.instanceof(Blob) }),
	nameOwnerBank: z.string(),
	accountNumber: z.string(),
	nameBank: z.string(),
});

export type RekeningSchemaType = z.infer<typeof rekeningSchema>;
