export interface UserManagement {
	status: number;
	message: string;
	data: ListDataUserManagement[];
}

export interface ListDataUserManagement {
	id: string;
	role: number;
	full_name: string;
	phone: string;
	password: string;
	email: string;
	nik: string;
	created_at: string;
	updated_at?: string;
	token?: string;
	data_token: DataToken[] | undefined[];
}

export interface DataToken {
	id: string;
	token: string;
	kode_kuisioner: string;
	form_token: string;
	form_name: string;
	user_id: string;
	created_at: string;
}

export interface LinkSidebars {
	name: string;
	icon: string; // here is data type of icon
	href: string;
	path: string;
	roles: string[];
	subMenus?: SubMenu[];
}

export interface SubMenu {
	id: number;
	type: string;
	name: string;
	href: string;
}
