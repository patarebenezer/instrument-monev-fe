import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { InjectTokenSchema } from '@/zodSchemas/formInputTokenSchema';

import { TokenGenerateInfo } from '@/types/auth/LoginInfo';

export const useInjectToken = () => {
	const { successToast, errorToast } = useAppToast();
	const queryClient = useQueryClient();

	return useMutation<TokenGenerateInfo, AxiosError, InjectTokenSchema>(
		async (variables: InjectTokenSchema) => {
			return await apiImonev
				.post(
					`api/v1/form-token/inject`,
					{
						user_id: variables.user_id,
						kode_kuisioner: variables.kode_kuisioner,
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
						title: `${'Token berhasil terbuka'}`,
					});
					queryClient.invalidateQueries({
						queryKey: ['list-token-instrument'],
					});
				}
			},
			onError: (error: AxiosError) => {
				errorToast({
					description: JSON.parse(error.request?.response)
						.message.detail.toString()
						.includes('exists')
						? 'Token sudah terdaftar'
						: 'Terjadi Kesalahan',
				});
			},
		}
	);
};
