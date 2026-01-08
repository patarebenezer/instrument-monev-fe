import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { CheckMailSchema } from '@/zodSchemas/loginFormSchema';

export const useCheckMail = () => {
	const { successToast, errorToast } = useAppToast();

	return useMutation(
		async (variables: CheckMailSchema) => {
			const { email } = variables;

			try {
				return await apiImonev
					.post(`/api/v1/check-account`, {
						email,
					})
					.then((result) => {
						const in30Minutes = 1 / 48;
						Cookies.set('monev-token', result.data?.data, {
							expires: in30Minutes,
						});
						return result.data;
					});
			} catch {
				throw new Error('Email tidak tersedia');
			}
		},
		{
			onSuccess: (value) => {
				successToast({
					title: value.message,
				});
			},
			onError: (value: AxiosError) => {
				errorToast({
					description: value?.message,
				});
			},
		}
	);
};
