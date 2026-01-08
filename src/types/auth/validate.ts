export interface Validate {
	error: boolean | null;
	ok: true | null;
	status: number;
	url: string;
}

export interface ResponseValidate {
	userId: string;
	email: string;
	iat: number;
	exp: number;
	aud: string;
	iss: string;
	tokenStatus: boolean;
	rolePmp: RolePmp;
	roleClient?: string;
	roles: Role[];
	biodata: Biodata;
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
	institutionName: string;
	pns: number;
	groupPns: string;
	positionPns: string;
	institutionRegency: InstitutionRegency;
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
