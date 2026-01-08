import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

export type GlobalInstrumentType = {
	reference: {
		path_draft_instrument: string;
		path_reference_file: string;
		detail_reference: {
			id: number;
			isKey: boolean;
			question_text: string;
			unique_params: string;
			question_number: number;
			column_reference: string;
		}[];
	};
	instrument: InstrumentNewModel[];
};

export type InstrumentNewModel = {
	id: string;
	nama_kuisioner: string;
	created_at: string;
	kode_kuisioner: string;
	submission_id: string;
	edit_submission_id?: string;
	answers?: Answer[];
	form_id?: string;
	status: string;
	jotform_created_at?: string;
	jotform_updated_at?: string;
	username: string;
	user_id: string;
	nsm: string;
	asal_petugas: string;
	updated_at: string;
	nik: string;
	pdf_url: string;
	form_token?: string;
	nama_ketua_pokja?: string;
	no_registrasi_pokja?: string;
	nama_kegiatan_bimtek?: string;
	id_imonev?: string;
};

export interface Answer {
	name: string;
	text: string;
	type: string;
	order: string;
	answer?: string | object;
	sublabels?: string;
	timeFormat?: string;
	prettyFormat?: string;
}

export const listNewModelInstrument = atom<InstrumentNewModel[] | null>(null);
listNewModelInstrument.debugLabel = 'listNewModelInstrument';

export const kodeKuisionerSelected = atom<string>('');

export const isHaveDataAtom = atom<boolean>(false);

export const isInjectToken = atom<boolean | null>(null);

export const pathReference = atomWithStorage<string>('pathReferenceFile', '');

export const listReference = atomWithStorage<string>(
	'dataReferenceInstrument',
	''
);

export const inNextButtonReference = atom<boolean>(false);
