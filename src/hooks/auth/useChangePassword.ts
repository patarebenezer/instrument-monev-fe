import { useMutation } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { ChangePasswordSchema } from '@/zodSchemas/loginFormSchema';

const useChangePassword = () => {
	const { successToast, errorToast } = useAppToast();
	const router = useRouter();

	return useMutation(
		['change-password'],
		async (variables: ChangePasswordSchema) => {
			const { oldPassword, password, confirmPassword } = variables;

			try {
				return apiImonev
					.post(
						'/api/v1/account/change-password',
						{
							old_password: oldPassword,
							password: password,
							confirm_password: confirmPassword,
						},
						{
							headers: {
								Authorization: 'Bearer ' + Cookies.get('monev-token'),
							},
						}
					)
					.then((response) => {
						if (response.data?.status === 0) {
							return;
						} else {
							setTimeout(() => {
								return router.push('/login');
							}, 500);
						}
					});
			} catch {
				throw new Error('Change Password failed');
			}
		},
		{
			onSuccess: () => {
				successToast({
					title: `Password berhasil diubah`,
				});
			},
			onError: () => {
				errorToast({
					description: 'Terjadi kesalahan',
				});
			},
		}
	);
};

export default useChangePassword;
