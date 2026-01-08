import { ListPanitia } from '@/types/auth/role';

export interface Organizer {
	status: number;
	id: string;
	name: string;
	email?: string;
	type: ListPanitia;
}
