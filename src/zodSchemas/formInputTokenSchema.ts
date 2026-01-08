import { z } from 'zod';

export const tokenFormSchema = z.object({
	token: z.string({ required_error: 'Token wajib di isi' }).min(5).nonempty(),
});

export const generateTokenFormSchema = z.object({
	id: z.string({ required_error: 'Random Id wajib di isi' }).min(5).nonempty(),
	kode_kuisioner: z
		.string({ required_error: 'Kode Kuisioner wajib di isi' })
		.min(5)
		.nonempty(),
});

export const injectTokenFormSchema = z.object({
	user_id: z.string(),
	kode_kuisioner: z.string(),
});

export const injectRoleFormSchema = z.object({
	user_id: z.string(),
	role: z.string(),
});

export type TokenSchema = z.infer<typeof tokenFormSchema>;
export type GenerateTokenSchema = z.infer<typeof generateTokenFormSchema>;
export type InjectTokenSchema = z.infer<typeof injectTokenFormSchema>;
export type InjectRoleShcema = z.infer<typeof injectRoleFormSchema>;
