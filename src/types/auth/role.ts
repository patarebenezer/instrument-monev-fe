export interface Role {
	id: string;
	application: string;
	code: ListRole;
	name: string;
	active: boolean;
}

export enum ListRole {
	ADMIN = 'admin',
	PANITIA = 'panitia',
	PESERTA = 'peserta',
}

export enum ListPanitia {
	LSP = 'LSP',
	SWAKELOLA = 'SWAKELOLA',
	PCU = 'PCU',
}

export enum ListApps {
	PMP = 'PMP',
	AMAN = 'AMAN',
}
