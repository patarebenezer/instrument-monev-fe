import { Role } from '@/types/auth/role';
import { Biodata } from '@/types/biodata';

export interface User {
	userId?: string;
	fullName?: string;
	nik?: string;
	email?: string;
	pob?: string;
	dob?: string;
	profile?: Profile;
	avatar?: string;
	password: string;
	last_login: Date;
	roles: Role[];
	userRole: UserRole[];
	biodata?: Biodata;
}

export interface Profile {
	id: string;
	name: string;
	user_id: string;
	fullName: string;
	nik: string;
	avatar: string;
	pob: string;
	dob: Date;
	biodata: boolean;
	user: string;
}

export interface UserRole {
	id: number;
	user_id: string;
	role_id: string;
	active: number;
	created_at: Date;
	updated_at: Date;
	user: string;
	role: string;
}
