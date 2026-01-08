import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { InjectRoleShcema } from '@/zodSchemas/formInputTokenSchema';

import { TokenGenerateInfo } from '@/types/auth/LoginInfo';

export const useInjectRole = () => {
	const { successToast, errorToast } = useAppToast();

	return useMutation<TokenGenerateInfo, AxiosError, InjectRoleShcema>(
		async (variables: InjectRoleShcema) => {
			return await apiImonev
				.post(
					`api/v1/account/change-role`,
					{
						user_id: variables.user_id,
						role: Number.parseInt(variables.role),
					},
					{
						headers: {
							Authorization: 'bearer ' + Cookies.get('monev-token')?.toString(),
						},
					}
				)
				.then((response) => {
					return response.data;
				});
		},
		{
			onSuccess: (data) => {
				if (data.status === 1) {
					successToast({
						title: `${'Role user berhasil dirubah'}`,
					});
				}
			},
			onError: (error: AxiosError) => {
				errorToast({
					description: JSON.parse(error.request?.response)
						.message.detail.toString()
						.includes('exists')
						? 'User sudah terdaftar'
						: 'Terjadi Kesalahan',
				});
			},
		}
	);
};
