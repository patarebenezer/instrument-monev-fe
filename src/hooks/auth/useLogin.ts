import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useSetAtom } from 'jotai';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';
import { currentUserAtom } from '@/store/auth';

import { store } from '@/pages/_app';
import { LoginFormSchemaType } from '@/zodSchemas/loginFormSchema';

import { LocalLoginInfo } from '@/types/auth/LoginInfo';

export const useLogin = () => {
	const { successToast, errorToast } = useAppToast();
	const setCurrentUser = useSetAtom(currentUserAtom);

	return useMutation<LocalLoginInfo, AxiosError, LoginFormSchemaType>(
		async (variables: LoginFormSchemaType) => {
			const { email, password } = variables;

			return await apiImonev
				.post(`/api/v1/sign-in`, {
					email,
					password,
				})
				.then((result) => {
					Cookies.set('pmp-token', result.data?.data?.nik);
					Cookies.set('monev-token', result.data?.data?.accessToken);
					Cookies.set('user-id', result.data?.data?.id);
					if (result.data?.data?.role === 1) {
						Cookies.set('type', result.data?.data?.role);
					}
					setCurrentUser({
						nik: result.data?.data?.nik,
						idMonev: result.data?.data?.id,
						email: result.data?.data?.email,
						name: result.data?.data?.email,
						accessToken: result.data?.data?.accessToken,
					});
					store.set(currentUserAtom, {
						nik: result.data?.data?.nik,
						idMonev: result.data?.data?.id,
						email: result.data?.data?.email,
						name: result.data?.data?.email,
						accessToken: result.data?.data?.accessToken,
					});
					return result.data;
				});
		},
		{
			onSuccess: (loggedInUser) => {
				successToast({
					title: `${loggedInUser?.data?.fullName} berhasil login`,
				});
			},
			onError: (error: AxiosError) => {
				errorToast({
					description:
						JSON.parse(error.request?.response).message.toString() ??
						'Terjadi kesalahan pada sistem',
				});
			},
		}
	);
};
