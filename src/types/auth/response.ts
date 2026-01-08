import { Alert } from '@/types/alert';
import { LoginInfo } from '@/types/auth/LoginInfo';
import { User } from '@/types/auth/user';

export interface LoginResponse {
	alert: Alert;
	data?: Partial<LoginInfo>;
}

export interface ProfileResponse {
	alert: Alert;
	data: User;
}
