import Cookies from 'js-cookie';
import * as React from 'react';

import { useCheckMail } from '@/hooks/auth/useCheckMail';
import useResetPassword from '@/hooks/auth/useResetPassword';

import UnauthedAppLayout from '@/components/layouts/public/UnauthedAppLayout';
import AMANForm from '@/components/ts-form/AMANForm';

import {
	CheckMailSchema,
	checkMailSchema,
	ResetPasswordSchema,
	resetPasswordSchema,
} from '@/zodSchemas/loginFormSchema';

import { NextPageWithLayout } from '@/types/declarations/page';

/**
 * Fortgot Password using ts-react/form
 * @author Adi Nugraha
 *
 * @description
 * handle form event check email and change password
 */

const ForgotPassword: NextPageWithLayout = () => {
	const [hidePassword, setHidePassword] = React.useState<boolean>(true);
	const { mutate: login } = useCheckMail();
	const { mutate: changePassword } = useResetPassword();

	const handleChangePassword = (values: ResetPasswordSchema) => {
		changePassword(values, {
			onSuccess: () => {
				Cookies.remove('monev-token');
				Cookies.remove('pmp-token');
				Cookies.remove('user-id');
			},
		});
	};

	const handleSubmitEmail = (values: CheckMailSchema) => {
		login(values, {
			onSuccess: () => {
				setHidePassword(false);
			},
		});
	};

	return (
		<>
			{hidePassword ? (
				<AMANForm
					schema={checkMailSchema}
					onSubmit={handleSubmitEmail}
					formProps={{
						isForgotPassword: true,
					}}
					props={{
						email: {
							label: 'Email',
							inputProps: {
								placeholder: 'Masukkan Email anda',
							},
						},
					}}
				/>
			) : (
				<AMANForm
					schema={resetPasswordSchema}
					onSubmit={handleChangePassword}
					formProps={{
						isForgotPassword: true,
					}}
					props={{
						password: {
							label: 'Password Baru',
							inputProps: { placeholder: 'Masukkan Password' },
							isPasswordField: true,
						},
						confirmPassword: {
							label: 'Ulangi Password Baru',
							inputProps: { placeholder: 'Masukkan Password' },
							isPasswordField: true,
							isResetPassword: true,
						},
					}}
				/>
			)}
		</>
	);
};

ForgotPassword.getLayout = (page) => {
	return (
		<UnauthedAppLayout pageTitle="Lupa Password">{page}</UnauthedAppLayout>
	);
};

export default ForgotPassword;
