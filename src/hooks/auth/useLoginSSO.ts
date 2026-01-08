import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/router';
import Parse from 'parse';

import { useLogin2 } from '@/hooks/auth/useLogin2';
import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import {
	LoginFormSchemaType,
	LoginSSOFormSchemaType,
} from '@/zodSchemas/loginFormSchema';

export const useLoginSSO = () => {
	const router = useRouter();
	const { errorToast } = useAppToast();

	const { mutate: login } = useLogin2();

	const handleLoginSubmit = (values: LoginSSOFormSchemaType) => {
		login(values, {
			onSuccess: () => {
				return router.push('/dashboard');
			},
		});
	};

	return useMutation(
		async (variables: LoginFormSchemaType) => {
			const { email: username, password } = variables;

			await apiImonev.post(`/api/v1/sign-in`, {
				username: username,
				password: password,
				clientId: router.query.clientId ?? '',
				refresh: false,
			});

			return variables;
		},
		{
			onSuccess: (loggedInUser) => {
				handleLoginSubmit({
					email: loggedInUser.email,
					password: 'default',
					token: loggedInUser.password ?? '',
				});
			},
			onError: (error) => {
				console.error(error);

				const parseError = error as Parse.Error;

				errorToast({
					description: parseError?.message ?? 'Terjadi kesalahan',
				});
			},
		}
	);
};
