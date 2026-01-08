import { z } from 'zod';

export const instansiSchema = z.object({
	lastEducation: z.object(
		{ label: z.string(), value: z.string() },
		{
			required_error: 'Pendidikan terakhir wajib diisi',
			invalid_type_error: 'Pilih salah satu',
		}
	),
	lastMajor: z.string().min(1, { message: 'Jurusan terakhir wajib diisi' }),
	institutionName: z
		.string()
		.min(1, { message: 'Institusi pendidikan wajib diisi' }),
	addressInstitution: z
		.string()
		.min(1, { message: 'Alamat domisili wajib diisi' })
		.max(255, { message: 'Maksimal 255 karakter' }),
	jabatanInstitution: z
		.string()
		.min(1, { message: 'Jabatan institusi wajib diisi' }),
});

export type InstansiSchemaType = z.infer<typeof instansiSchema>;
