import { Box, Flex, Link, Text } from '@chakra-ui/react';
import Cookies from 'js-cookie';
import React from 'react';

import useChangePassword from '@/hooks/auth/useChangePassword';

import BannerComponent from '@/components/badge/BannerComponent';
import AMANForm from '@/components/ts-form/AMANForm';

import {
	ChangePasswordSchema,
	changePasswordSchema,
} from '@/zodSchemas/loginFormSchema';

const ProfileSecurity = () => {
	const { mutate: changePassword } = useChangePassword();

	const handleChangePassword = (values: ChangePasswordSchema) => {
		changePassword(values, {
			onSuccess: () => {
				Cookies.remove('monev-token');
				Cookies.remove('pmp-token');
				Cookies.remove('user-id');
			},
		});
	};
	return (
		<Box px={4}>
			{process.env.NEXT_PUBLIC_SSO_CONFIG?.toString() === 'ON' ? (
				<Box>
					<BannerComponent
						statusBanner="info"
						title="Perhatian!"
						description={
							<Flex
								flexDir="column"
								fontSize={['sm', 'sm', 'md', 'md']}
								fontWeight="light"
							>
								<Text>
									Klik pada link berikut{' '}
									<Link
										fontStyle="italic"
										href={`${process.env.NEXT_PUBLIC_PMP_CLIENT_URL}/my-profile`}
									>
										(ganti password)
									</Link>{' '}
									untuk mengganti password anda
								</Text>
							</Flex>
						}
					/>
				</Box>
			) : (
				<AMANForm
					schema={changePasswordSchema}
					onSubmit={handleChangePassword}
					props={{
						oldPassword: {
							label: 'Password Lama Anda',
							inputProps: { placeholder: 'Masukkan Password' },
							isPasswordField: true,
						},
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
		</Box>
	);
};

export default ProfileSecurity;
