export interface LoginInfo {
	id?: string;
	userId: string;
	email: string;
	nik: string;
	accessToken: string;
	iat: number;
	exp: number;
	aud: string;
	iss: string;
	tokenStatus: boolean;
	rolePmp: RolePmp;
	pmpToken: string;
	roleClient?: number;
	roles?: Role[];
	biodata: Biodata;
}

export interface LocalLoginInfo {
	status: number;
	message: string;
	data: {
		id: string;
		fullName: string;
		email: string;
		nik: string;
		role: number;
		createdAt: string;
		accessToken: string;
	};
}
export interface TokenGenerateInfo {
	status: number;
	message: string;
	data: {
		id: string;
		token: string;
		kode_kuisioner: string;
		created_by: string;
		created_at: string;
	};
}
export interface LocalRegisterInfo {
	status: number;
	message: Message | string;
	data: DataError[] | DataSuccess;
}

export interface Message {
	length: number;
	name: string;
	severity: string;
	code: string;
	detail: string;
	schema: string;
	table: string;
	constraint: string;
	file: string;
	line: string;
	routine: string;
}

export interface DataError {
	type: string;
	value: string;
	msg: string;
	path: string;
	location: string;
}

export interface DataSuccess {
	id: string;
}

export interface RolePmp {
	id: string;
	code: string;
	name: string;
	active: boolean;
}

export interface Role {
	id: string;
	application: string;
	code: string;
	name: string;
	active: boolean;
}

export interface Biodata {
	fullName: string;
	nik: string;
	hp: string;
	whatsapp: string;
	gender: string;
	pob: string;
	dob: string;
	address: string;
	regencyCode: string;
	patchAvatar: string;
	fileNameAvatar: string;
	lastEducation: string;
	lastMajor: string;
	institutionName: string;
	institutionAddress: string;
	institutionRegencyCode: string;
	jobExperience: string;
	pns: number;
	nip: string;
	unitPns: string;
	groupPns: string;
	positionPns: string;
	patchBank: string;
	fileNameBank: string;
	accountNumber: string;
	nameOwnerBank: string;
	nameBank: string;
	npwp: string;
	patchNpwp: string;
	fileNameNpwp?: string;
	patchTtd: string;
	patchKtp: string;
	institutionRegency: InstitutionRegency;
	regency: Regency;
}

export interface InstitutionRegency {
	regencyCode: string;
	name: string;
	province: Province;
}

export interface Province {
	provinceCode: string;
	name: string;
}

export interface Regency {
	regencyCode: string;
	name: string;
	province: Province2;
}

export interface Province2 {
	provinceCode: string;
	name: string;
}
