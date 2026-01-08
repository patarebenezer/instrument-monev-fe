import { z } from 'zod';

export const resetPasswordSchema = z.object({
	oldPassword: z.string().nullable(),
	newPassword: z.string().nullable(),
	newPasswordConfirmation: z.string().nullable(),
});

export type ResetPasswordSchemaType = z.infer<typeof resetPasswordSchema>;
