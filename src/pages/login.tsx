import { Text } from '@chakra-ui/react';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import * as React from 'react';

import { useLogin } from '@/hooks/auth/useLogin';
import { useLoginSSO } from '@/hooks/auth/useLoginSSO';

import BannerComponent from '@/components/badge/BannerComponent';
import ChatWidget from '@/components/dashboard/ChatWidget';
import UnauthedAppLayout from '@/components/layouts/public/UnauthedAppLayout';
import AMANForm from '@/components/ts-form/AMANForm';

import {
	loginFormSchema,
	LoginFormSchemaType,
	loginSSOFormSchema,
	LoginSSOFormSchemaType,
} from '@/zodSchemas/loginFormSchema';

import { NextPageWithLayout } from '@/types/declarations/page';

const LoginPage: NextPageWithLayout = () => {
	const router = useRouter();
	const { mutate: loginSSO } = useLoginSSO();

	const handleLoginSubmitSSO = (values: LoginSSOFormSchemaType) => {
		loginSSO(values, {
			onSuccess: () => {
				return router.push('/dashboard');
			},
		});
	};

	const { mutate: login } = useLogin();

	const handleLoginSubmit = (values: LoginFormSchemaType) => {
		login(values, {
			onSuccess: () => {
				return router.push('/dashboard');
			},
		});
	};

	React.useEffect(() => {
		if (process.env.NEXT_PUBLIC_SSO_CONFIG?.toString() === 'OFF') {
			return;
		} else {
			Cookies.remove('monev-token');
			Cookies.remove('pmp-token');
			Cookies.remove('user-id');
			Cookies.remove('type');
			router.push(
				(process.env.NEXT_PUBLIC_PMP_CLIENT_URL as string) +
					`/login?clientId=${process.env.NEXT_PUBLIC_CLIENT_ID}`
			);
		}
		return () => {};
	}, [router]);

	return (
		<>
			<ChatWidget />
			{process.env.NEXT_PUBLIC_SSO_CONFIG === 'OFF' && (
				<BannerComponent
					marginY={5}
					statusBanner="warning"
					title="Pengumuman..!"
					description={
						<Text>
							Dalam waktu dekat, akan dilakukan integrasi data dan pengaktifan
							Fitur Single Sign On AMAN dan Imonev di Aplikasi PMP.
							<br />
							Lakukan Pendaftaran Melalui Aplikasi PMP, Pastikan Data Anda Benar
							dan Sesuai
						</Text>
					}
				/>
			)}
			{process.env.NEXT_PUBLIC_SSO_CONFIG?.toString() === 'ON' ? (
				<AMANForm
					schema={loginSSOFormSchema}
					onSubmit={
						process.env.NEXT_PUBLIC_SSO_CONFIG?.toString() === 'ON'
							? handleLoginSubmitSSO
							: handleLoginSubmit
					}
					formProps={{
						isLoginForm: true,
					}}
					props={{
						email: {
							label: 'Email',
							inputProps: { placeholder: 'Masukkan Email' },
						},
						password: {
							label: 'Password',
							inputProps: { placeholder: 'Masukkan Password' },
							isPasswordField: true,
							isResetPassword: true,
						},
						token: {
							label: 'Token',
						},
					}}
				/>
			) : (
				<AMANForm
					schema={loginFormSchema}
					onSubmit={
						process.env.NEXT_PUBLIC_SSO_CONFIG?.toString() === 'ON'
							? handleLoginSubmitSSO
							: handleLoginSubmit
					}
					formProps={{
						isLoginForm: true,
					}}
					props={{
						email: {
							label: 'Email',
							inputProps: { placeholder: 'Masukkan Email' },
						},
						password: {
							label: 'Password',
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

LoginPage.getLayout = (page) => {
	return <UnauthedAppLayout pageTitle="Login">{page}</UnauthedAppLayout>;
};

export default LoginPage;
