import { z } from 'zod';

const optionsSchema = z.object({
	label: z.string(),
	value: z.string(),
});

const madrasahSchema = z.object({
	objectId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	nama: z.string(),
	nsm: z.string(),
	alamat: z.string(),
});

const regionSchema = z.object({
	createdAt: z.string(),
	updatedAt: z.string(),
	nama: z.string(),
	kode: z.string(),
	objectId: z.string(),
	__type: z.string(),
	className: z.string(),
});

const kabupatenSchema = z.object({
	createdAt: z.string(),
	updatedAt: z.string(),
	nama: z.string(),
	kode: z.string(),
	provinsi: regionSchema,
	objectId: z.string(),
});

const kecamatanSchema = z.object({
	createdAt: z.string(),
	updatedAt: z.string(),
	nama: z.string(),
	kode: z.string(),
	kabupaten: regionSchema,
	objectId: z.string(),
});

export const queryParametersTokenSchema = z.object({
	search: z.string().optional(),
	sort: optionsSchema.optional(),
});

export const queryParametersPermohonanSchema = z.object({
	search: z.string().optional(),
	jenisProgram: z.array(optionsSchema).optional(),
	status: z.array(optionsSchema).optional(),
	jenisInstrument: z.array(optionsSchema).optional(),
	regionInstrument: z.array(optionsSchema).optional(),
	classInstrument: z.array(optionsSchema).optional(),
	sort: optionsSchema.optional(),
	page: z.number().nonnegative(),
	perPage: z.number().nonnegative(),
});

export const queryParametersFilter = z.object({
	jenisInstrument: optionsSchema.optional(),
	regionInstrument: optionsSchema.optional(),
	region2Instrument: optionsSchema.optional(),
	classInstrument: z.array(optionsSchema).optional(),
});

export const formNewPermohonanSchema = z.object({
	provinsiKedudukan: optionsSchema.nullable(),
	kabupatenKotaKedudukan: optionsSchema.nullable(),
	kecamatanKedudukan: optionsSchema.nullable(),
	provinsiTujuan: optionsSchema.nullable(),
	kabupatenKotaTujuan: optionsSchema.nullable(),
	kecamatanTujuan: optionsSchema.nullable(),
	optionsProvinsi: optionsSchema.nullable(),
	jenisProgram: optionsSchema.nullable(),
	jenisPerjadin: optionsSchema.nullable(),
	tanggalPerjadinSehari: z.object({
		tanggal: z.date(),
		jamMulai: z.string().nullable(),
		jamSelesai: z.string().nullable(),
	}),
	tanggalPerjadinMenginap: z.object({
		mulai: z.date(),
		akhir: z.date(),
	}),
	sasaranPerjadin: optionsSchema.nullable(),
	madrasah: z.array(madrasahSchema),
	statusPerjadin: optionsSchema.nullable(),
	pelaku: z.string(),
});

export type optionSchemaType = z.infer<typeof optionsSchema>;
export type madrasahSchemaType = z.infer<typeof madrasahSchema>;
export type kabupatenSchemaType = z.infer<typeof kabupatenSchema>;
export type kecamatanSchemaType = z.infer<typeof kecamatanSchema>;
export type queryParametersPermohonanSchemaType = z.infer<
	typeof queryParametersPermohonanSchema
>;
export type queryFilterTokenType = z.infer<typeof queryParametersTokenSchema>;
export type queryParametersDashboardType = z.infer<
	typeof queryParametersFilter
>;
export type formNewPermohonanSchemaType = z.infer<
	typeof formNewPermohonanSchema
>;
