import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { RegisterFormSchemaType } from '@/zodSchemas/registerFormSchema';

import { LocalRegisterInfo } from '@/types/auth/LoginInfo';

export const useRegister = () => {
	const { successToast, errorToast } = useAppToast();

	return useMutation<LocalRegisterInfo, AxiosError, RegisterFormSchemaType>(
		async (variables: RegisterFormSchemaType) => {
			const { email, full_name, phone, nik, password } = variables;
			const payload = {
				email,
				full_name,
				phone,
				nik,
				role: '2',
				password,
			};

			return await apiImonev
				.post(`/api/v1/account`, payload)
				.then((response) => {
					return response.data;
				});
		},
		{
			onSuccess: (registeredUser) => {
				successToast({
					title: `${registeredUser.message}`,
				});
			},
			onError: (error: AxiosError) => {
				errorToast({
					description: JSON.parse(error.request?.response)
						.message.detail.toString()
						.includes('email')
						? 'Email sudah terdaftar'
						: // eslint-disable-next-line unicorn/no-nested-ternary
						JSON.parse(error.request?.response)
								.message.detail.toString()
								.includes('nik')
						? 'NIK sudah terdaftar'
						: 'Terjadi Kesalahan',
				});
			},
		}
	);
};
