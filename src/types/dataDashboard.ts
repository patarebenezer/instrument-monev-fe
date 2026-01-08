export interface MainDataDashboard {
	status: number;
	message: string;
	data: DataDashboard[];
}

export interface DataDashboard {
	id: string;
	nama_kuisioner: string;
	created_at: string;
	kode_kuisioner: string;
	submission_id: string;
	edit_submission_id: string;
	answers: Answers[];
	form_id: string;
	status: string;
	jotform_created_at: string;
	jotform_updated_at?: string;
	username: string;
	user_id: string;
	nsm?: string;
	asal_petugas: string;
	updated_at: string;
	nik: string;
	pdf_url: string;
	form_token?: string;
	nama_ketua_pokja?: string;
	no_registrasi_pokja?: string;
	nama_kegiatan_bimtek?: string;
	id_imonev?: string;
	email: string;
	full_name: string;
	province_code: string;
	regency_code: string;
	pelaku_perjadin: string;
	regency_user: string;
	province_user: string;
}

export interface Answers {
	name: string;
	text: string;
	type: string;
	order: string;
	answer: string | object;
	sublabels?: string;
	timeFormat?: string;
	prettyFormat?: string;
	maxValue?: string;
}

export interface UserTokenInstrument {
	created_at: string;
	id: string;
	token: string;
	kode_kuisioner: string;
	form_token: string;
	form_name: string;
	user_id: string;
}
