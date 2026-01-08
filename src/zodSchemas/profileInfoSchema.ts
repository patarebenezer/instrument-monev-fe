import { createUniqueFieldSchema } from '@ts-react/form';
import { z } from 'zod';

export const AdministrasiSchema = createUniqueFieldSchema(
	z.object({
		label: z.string().optional(),
		value: z.string().optional(),
	}) ?? z.string().optional(),
	'administation'
);
export const AdministrasiSchemaRegency = createUniqueFieldSchema(
	z.object({
		label: z.string().optional(),
		value: z.string().optional(),
	}) ?? z.string().optional(),
	'regency'
);
export const AdministrasiSchemaDistrict = createUniqueFieldSchema(
	z.object({
		label: z.string().optional(),
		value: z.string().optional(),
	}) ?? z.string().optional(),
	'district'
);
export const AdministrasiSchemaVillage = createUniqueFieldSchema(
	z.object({
		label: z.string().optional(),
		value: z.string().optional(),
	}) ?? z.string().optional(),
	'village'
);

export const PhoneNumberSchema = createUniqueFieldSchema(
	z.string().regex(/^\d+$/, 'Masukan Nomor HP'),
	'phone'
);

export const biodataSchema = z.object({
	fullName: z
		.string({ required_error: 'Nama lengkap wajib di isi' })
		.nonempty('Nama lengkap wajib di isi'),
	nik: z
		.string({ required_error: 'NIK wajib 16 digit' })
		.min(16, { message: 'NIK wajib 16 digit' }),
	phone: PhoneNumberSchema,
	whatsapp: PhoneNumberSchema,
	gender: z.object({ label: z.string(), value: z.string() }),
	pelakuPerjadin: z.object({
		label: z.string().nonempty('Pelaku perjadin wajib di isi'),
		value: z.string().nonempty('Pelaku perjadin wajib di isi'),
	}),
	pob: z
		.string({ required_error: 'Tempat lahir wajib diisi' })
		.min(1, { message: 'Tempat lahir wajib diisi' }),
	dob: z
		.string({ required_error: 'Alamat domisili wajib diisi' })
		.min(1, { message: 'Alamat domisili wajib diisi' })
		.max(255, { message: 'Maksimal 255 karakter' }),
	addministration: AdministrasiSchema,
	address: z.string(),
});

export type BiodataSchemaType = z.infer<typeof biodataSchema>;
