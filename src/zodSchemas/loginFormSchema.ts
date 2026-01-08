/* eslint-disable sonarjs/no-duplicate-string */
import { createUniqueFieldSchema } from '@ts-react/form';
import { z } from 'zod';

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const MAX_FILE_SIZE_PDF = 5 * 1024 * 1024;
const MAX_FILE_SIZE_EXCEL = 30 * 1024 * 1024;

const ACCEPTED_IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/jpg']);
const ACCEPTED_FILE_TYPES = new Set(['application/pdf']);
const ACCEPTED_EXCEL_TYPES = new Set([
	'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
	'application/vnd.ms-excel',
	'application/csv',
	'application/x-csv',
	'text/comma-separated-values',
	'text/x-comma-separated-values',
	'text/csv',
]);

export const TokenSchema = createUniqueFieldSchema(
	z.string().optional(),
	'token'
);

export const ExcelFileSchema = createUniqueFieldSchema(
	z
		.any()
		.refine(
			(file) => file?.size <= MAX_FILE_SIZE_EXCEL,
			`Max image size is 30MB.`
		)
		.refine(
			(file) => ACCEPTED_EXCEL_TYPES.has(file?.type),
			'Only .xls .xlsx .csv formats are supported.'
		),
	'path_reference_file'
);

export const PdfFileSchema = createUniqueFieldSchema(
	z
		.any()
		.refine((file) => file?.size <= MAX_FILE_SIZE_PDF, `Max image size is 5MB.`)
		.refine(
			(file) => ACCEPTED_FILE_TYPES.has(file?.type),
			'Only .pdf formats are supported.'
		),
	'path_draft_instrument'
);

export const ImageFileSchema = createUniqueFieldSchema(
	z
		.any()
		.refine((file) => file?.size <= MAX_FILE_SIZE, `Max image size is 5MB.`)
		.refine(
			(file) => ACCEPTED_IMAGE_TYPES.has(file?.type),
			'Only .jpg, .jpeg, .png and .webp formats are supported.'
		),
	'path_header_instrument'
);

export const RequiredListType = z.array(z.any());

export const loginFormSchema = z.object({
	email: z
		.string({ required_error: 'Email wajib di isi' })
		.email('Email wajib di isi'),
	password: z
		.string({ required_error: 'Password wajib di isi' })
		.nonempty('Password wajib di isi'),
});

export const loginSSOFormSchema = z.object({
	email: z
		.string({ required_error: 'Email wajib di isi' })
		.email('Email wajib di isi'),
	password: z
		.string({ required_error: 'Password wajib di isi' })
		.nonempty('Password wajib di isi'),
	token: z.string().optional(),
});

export const changePasswordSchema = z.object({
	oldPassword: z
		.string({ required_error: 'Password lama wajib di isi' })
		.nonempty('Password lama wajib di isi'),
	password: z
		.string({ required_error: 'Password baru wajib di isi' })
		.nonempty('Password baru wajib di isi')
		.min(3),
	confirmPassword: z
		.string({ required_error: 'Konfirmasi password wajib di isi' })
		.nonempty('Konfirmasi password wajib di isi')
		.min(3),
});

export const resetPasswordSchema = z.object({
	password: z
		.string({ required_error: 'Password baru wajib di isi' })
		.nonempty('Password baru wajib di isi')
		.min(3),
	confirmPassword: z
		.string({ required_error: 'Konfirmasi password wajib di isi' })
		.nonempty('Konfirmasi password wajib di isi')
		.min(3),
});

export const checkMailSchema = z.object({
	email: z
		.string({ required_error: 'Email wajib di isi' })
		.nonempty('Email wajib di isi'),
});

export const managemnetForm1 = z.object({
	lembaga: z.object({ label: z.string(), value: z.string() }),
	form_kode_lembaga: z.object({ label: z.string(), value: z.string() }),
	created_by: z.string().nonempty(),
	form_type: z.object({ label: z.string(), value: z.string() }),
	admin_name: z.string().nonempty(),
	name_form: z.string().nonempty(),
	id_form: z.string().nonempty(),
	id_form_test: z.string().nonempty(),
	randomId: z.string().nonempty(),
	status: z.string().nonempty(),
	created_at: z.string().min(1).max(255),
	step_status: z.number(),
	path_header_instrument: ImageFileSchema,
});

export const editManagemnetForm2 = z.object({
	id: z.string().nonempty(),
	step_status: z.number().max(255),
	status: z.string().nonempty(),
	form_type: z.string().nonempty(),
	id_form: z.string().nonempty(),
	id_form_test: z.string().nonempty(),
	name_form: z.string().nonempty(),
	path_header_instrument: ImageFileSchema,
});

export const editManagemnetForm3 = z.object({
	id: z.string().nonempty(),
	step_status: z.number().max(255),
	status: z.string().nonempty(),
	form_type: z.string().nonempty(),
	name_form: z.string().nonempty(),
	id_form: z.string().nonempty(),
	id_form_test: z.string().nonempty(),
	path_header_instrument: ImageFileSchema,
	path_reference_file: ExcelFileSchema,
});

export const managemnetForm2 = z.object({
	id: z.string().nonempty(),
	form_type: z.string().nonempty(),
	lembaga: z.string().nonempty(),
	form_kode_lembaga: z.string().nonempty(),
	name_form: z.string().nonempty(),
	step_status: z.number().max(255),
	status: z.string().nonempty(),
	id_form: z.string().nonempty(),
	id_form_test: z.string().nonempty(),
	reference_file: z.boolean().optional(),
});

export const managementForm3 = z.object({
	id: z.string().nonempty(),
	step_status: z.number().max(255), // dropdown
	name_form: z.string().nonempty(),
	form_type: z.string().nonempty(),
	path_reference_file: ExcelFileSchema,
	detail_reference: RequiredListType,
});

export type LoginFormSchemaType = z.infer<typeof loginFormSchema>;
export type LoginSSOFormSchemaType = z.infer<typeof loginSSOFormSchema>;
export type ChangePasswordSchema = z.infer<typeof changePasswordSchema>;
export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>;
export type CheckMailSchema = z.infer<typeof checkMailSchema>;
export type ManagementFormSchemaType = z.infer<typeof managemnetForm1>;
export type ManagementEditFormSchema2Type = z.infer<typeof editManagemnetForm2>;
export type ManagementEditFormSchema3Type = z.infer<typeof editManagemnetForm3>;
export type ManagementFormSchema2Type = z.infer<typeof managemnetForm2>;
export type ManagementFormSchema3Type = z.infer<typeof managementForm3>;
