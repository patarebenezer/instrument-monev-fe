import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import * as React from 'react';

import { useRegister } from '@/hooks/auth/useRegister';

import BannerComponent from '@/components/badge/BannerComponent';
import UnauthedAppLayout from '@/components/layouts/public/UnauthedAppLayout';
import AMANForm from '@/components/ts-form/AMANForm';

import {
	registerFormSchema,
	RegisterFormSchemaType,
} from '@/zodSchemas/registerFormSchema';

import { NextPageWithLayout } from '@/types/declarations/page';

const LoginPage: NextPageWithLayout = () => {
	const router = useRouter();

	const { mutate: register } = useRegister();

	const handleRegisterSubmit = (values: RegisterFormSchemaType) => {
		register(values, {
			onSuccess: () => {
				router.push('/login');
			},
		});
	};

	React.useEffect(() => {
		if (process.env.NEXT_PUBLIC_SSO_CONFIG?.toString() === 'ON') {
			Cookies.remove('monev-token');
			Cookies.remove('pmp-token');
			Cookies.remove('user-id');
			Cookies.remove('type');
			router.push(
				(process.env.NEXT_PUBLIC_PMP_CLIENT_URL as string) +
					`/login?clientId=${process.env.NEXT_PUBLIC_CLIENT_ID}`
			);
		} else {
			return;
		}
		return () => {};
	}, [router]);

	return (
		<>
			<BannerComponent
				statusBanner="info"
				title="Perhatian!"
				description="Pastikan pengisian NIK sudah sesuai dengan yang terdaftar pada aplikasi AMAN, agar tidak mengulangi pengisian data diri anda."
			/>
			<AMANForm
				schema={registerFormSchema}
				onSubmit={handleRegisterSubmit}
				formProps={{
					isRegisterForm: true,
				}}
				props={{
					email: {
						label: 'Email',
						inputProps: { placeholder: 'Masukkan Email' },
					},
					full_name: {
						label: 'Full Name',
						inputProps: { placeholder: 'Masukkan Nama Lengkap' },
					},
					phone: {
						label: 'Phone',
						inputProps: { placeholder: 'Masukkan Nomor HP' },
					},
					nik: {
						label: 'NIK',
						inputProps: { placeholder: 'Masukkan NIK' },
					},
					password: {
						label: 'Password',
						inputProps: { placeholder: 'Masukkan Password' },
						isPasswordField: true,
					},

					passwordConfirmation: {
						label: 'Konfirmasi Password',
						inputProps: { placeholder: 'Masukkan Konfirmasi Password' },
						isPasswordField: true,
					},
				}}
			/>
		</>
	);
};

LoginPage.getLayout = (page) => {
	return <UnauthedAppLayout pageTitle="Register">{page}</UnauthedAppLayout>;
};

export default LoginPage;
