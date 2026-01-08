export interface TokenForm {
	token: string;
}

export interface ConfimToken {
	status: number;
	message: string;
	data: Data;
}

export interface Data {
	id: string;
	token: string;
	kode_kuisioner: string;
	created_by: string;
	created_at: string;
	instrument: Instrument;
	typeInstrument: ItemInstrument;
}

export interface Instrument {
	id: string;
	token: string;
	kode_kuisioner: string;
	form_token: string;
	form_name: string;
	user_id: string;
	created_at: string;
}

export type FormAutomation = {
	id: string;
	name_form: string;
	path_header_instrument: string;
	path_draft_instrument: string;
	path_reference_file: string;
	form_type: string;
	id_form: string;
	reference_file: boolean;
	detail_reference?: ReferenceQuestionType[] | string[];
	created_by: string;
	admin_name: string;
	status: string;
	lembaga: string;
	form_kode_lembaga: string;
	description_status: string;
	step_status: number;
	created_at: string;
	updated_at: string;
};

export interface GenerateNewInstrument {
	status: number;
	message: string;
	data: {
		id: string;
		name_form: string;
		path_header_instrument: string;
		path_draft_instrument: string;
		path_reference_file: string;
		id_form: string;
		reference_file: boolean;
		detail_reference?: ReferenceQuestionType[] | string[];
		created_by: string;
		admin_name: string;
		status: string;
		description_status: string;
		step_status: number;
		created_at: string;
		updated_at: string;
	};
}

export interface NewInstrumentInfo {
	id: string;
	name_form: string;
	kode_form?: string;
	kode_instrument?: string;
	path_header_instrument: string;
	path_draft_instrument: string;
	path_reference_file: string;
	id_form: string;
	id_form_test: string;
	reference_file: boolean;
	detail_reference?: ReferenceQuestionType[];
	created_by: string;
	admin_name: string;
	is_public?: boolean;
	form_type: string;
	status: string;
	description_status: string;
	step_status: number;
	testing_submition_id: string;
	testing_pdf_link: string;
	lembaga: string;
	form_kode_lembaga: string;
	created_at: string;
	updated_at: string;
}

export interface ReferenceQuestionType {
	id: number;
	question_number: number;
	question_text: string;
	unique_params: string;
	column_reference: string;
	isKey: boolean;
}

export interface CoreListInstrument {
	id: number;
	automate_form_id?: string;
	token_form_id: string;
	type_kuisioner: string;
	name_kuisioner: string;
	kode_kuisioner: string;
	kode_name: string;
	kode_number: string;
	token: string;
	created_at: string;
	updated_at?: string;
	is_public: boolean;
}

export interface ItemInstrument {
	id: string;
	automate_form_id?: string;
	token_form_id: string;
	type_kuisioner: string;
	name_kuisioner: string;
	kode_kuisioner: string;
	kode_name: string;
	kode_number: string;
	token: string;
	created_at: string;
	updated_at?: string;
	id_jotform: string;
	lembaga: string;
	form_kode_lembaga?: string;
	is_public?: boolean;
	published: boolean;
	form_token: string;
	form_name: string;
	user_id: string;
	name_form: string;
	path_header_instrument?: string;
	path_draft_instrument?: string;
	path_reference_file?: string;
	id_form: string;
	reference_file: boolean;
	detail_reference?: DetailReference[];
	created_by?: string;
	admin_name?: string;
	status: string;
	description_status?: string;
	step_status: number;
	form_type: string;
	testing_submition?: object[];
	testing_pdf_link?: string;
	testing_submition_id?: string;
	kode_form?: string;
	kode_instrument?: string;
}

export interface DetailReference {
	id: number;
	question_text: string;
	unique_params: string;
	question_number: number;
	column_reference: string;
	isKey?: boolean;
}
