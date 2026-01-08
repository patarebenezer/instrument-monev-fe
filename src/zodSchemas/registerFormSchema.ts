import { z } from 'zod';

export const registerFormSchema = z
	.object({
		email: z.string().email('Masukkan Email'),
		full_name: z.string().nonempty('Nama lengkap wajib di isi'),
		phone: z.string().regex(/^\d+$/, 'Masukan Nomor HP'),
		nik: z
			.string()
			.min(16, 'NIK tidak valid')
			.max(16, 'NIK tidak valid')
			.nonempty('NIK wajib di isi'),
		password: z
			.string()
			.regex(
				/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.{8,})/,
				`minimal 8 karakter, terdiri dari huruf besar, huruf kecil, dan angka`
			)
			.nonempty('Password wajib di isi'),
		passwordConfirmation: z
			.string()
			.nonempty('Konfirmasi password wajib di isi'),
	})
	.refine((data) => data.password === data.passwordConfirmation, {
		message: 'Password tidak sama',
		path: ['passwordConfirmation'],
	});

export type RegisterFormSchemaType = z.infer<typeof registerFormSchema>;
