import { User } from '@/types/auth/user';
import { Regency } from '@/types/regency';

export interface Biodata {
	id_biodata_pmp?: string;
	id?: string;
	userId?: string;
	fullName?: string;
	nik?: string;
	hp?: string;
	whatsapp?: string;
	gender?: Gender | string;
	pob?: string;
	dob?: string;
	address?: string;
	provinceCode?: string;
	regency?: Regency;
	regencyCode?: string;
	regencyName?: string;
	districtCode?: string;
	districtName?: string;
	villageCode?: string;
	villageName?: string;
	fileAvatar?: File;
	patchAvatar?: string;
	fileNameAvatar?: string;
	lastEducation?: Education;
	lastMajor?: string;
	institutionName?: string;
	institutionAddress?: string;
	institutionRegency?: Regency;
	institutionRegencyCode?: string;
	institutionRegencyName?: string;
	jobExperience?: string;
	pns?: string | number;
	nip?: string;
	unitPns?: string;
	groupPns?: string;
	positionPns?: string;
	patchBank?: string;
	fileBank?: File;
	accountNumber?: string;
	nameOwnerBank?: string;
	nameBank?: string;
	npwp?: string;
	patchNpwp?: string;
	fileNpwp?: File;
	user?: User;

	pelakuPerjadin?: string;
	ttd_pelaku_perjadin?: string;
	rekening_path?: string;
	npwp_path?: string;
	lsp_id?: string;
	input_by_lms?: number;
	jabatan_provinsi_id?: string;
	jabatan_kabupaten_id?: string;
	jabatan_kecamatan_id?: string;
	nip_is_verified?: number;
	no_telepon_is_verified?: number;
	email_is_verified?: number;
	cabang_bank?: string;
	kode_bank?: string;
	objectId?: string;
	institution_province_code?: string;
}

export interface UseMutationUploadFileVariables {
	ParentLink_Category: string;
	ParentLink_RecID: string;
	RecId: string;
	progressCallBack?: (progressEvent: ProgressEvent) => void;
	file: File;
}

export enum Education {
	SMK = 'SMK',
	SMA = 'SMA',
	MA = 'MA',
	S1 = 'S1',
	S2 = 'S2',
	S3 = 'S3',
}

export const eduationList = Object.values(Education);

export enum Gender {
	MALE = 'L',
	FEMALE = 'P',
}

export const ListGender = Object.values(Gender);

export const getLongGender = (gender?: Gender): string => {
	switch (gender) {
		case Gender.MALE: {
			return 'Laki-laki';
		}

		case Gender.FEMALE: {
			return 'Perempuan';
		}

		default: {
			return '-';
		}
	}
};
