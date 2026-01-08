import { Box, Spinner, Text } from '@chakra-ui/react';
import { useAtom, useSetAtom } from 'jotai';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

import { useAppToast } from '@/hooks/utils/useAppToast';

import UnauthedAppLayout from '@/components/layouts/public/UnauthedAppLayout';

import { apiImonev } from '@/store/api';
import {
	accessTokenClient,
	currentUserAtom,
	moduleAccessUser,
} from '@/store/auth';
import { currentUserId } from '@/store/userId';

import { store } from '@/pages/_app';

import { NextPageWithLayout } from '@/types/declarations/page';
import { AxiosErrorResponse } from '@/types/Response';

/**
 * Get Token SSO
 * and process redirect to /validate/login
 *
 * @return {ReactNode}
 */

const Page: NextPageWithLayout = () => {
	const router = useRouter();
	const { errorToast } = useAppToast();

	const { token } = router.query;
	const [tokenAccess, setTokenAccess] = useAtom(accessTokenClient);
	const setModuleAccess = useSetAtom(moduleAccessUser);
	const [isLoading, setIsLoading] = useState<boolean>(true);
	const setCurrentUser = useSetAtom(currentUserAtom);
	const [, setIdUser] = useAtom(currentUserId);

	const monevToken = Cookies.get('monev-token');

	const handleLogout = async (error: AxiosErrorResponse) => {
		Cookies.remove('monev-token');
		Cookies.remove('pmp-token');
		Cookies.remove('user-id');
		Cookies.remove('type');
		errorToast({
			description:
				JSON.parse(error.request?.response).message.toString() ??
				'NIK dan email tidak cocok',
		});
		router.push('/');
	};

	useEffect(() => {
		if (process.env.NEXT_PUBLIC_SSO_CONFIG?.toString() === 'OFF') {
			Cookies.remove('monev-token');
			Cookies.remove('pmp-token');
			Cookies.remove('user-id');
			Cookies.remove('type');
			router.push('/');
		} else {
			return;
		}
		return () => {};
	}, [router]);

	// eslint-disable-next-line sonarjs/cognitive-complexity
	useEffect(() => {
		setIsLoading(true);

		if (!!token && token?.toString().length === 0) {
			router.push('/');
		}
		if (!!token && token?.toString().length > 0 && monevToken === undefined) {
			setTokenAccess(token?.toString() ?? '');
			store.set(accessTokenClient, token?.toString());

			apiImonev
				.post(`/api/v1/sign-in`, {
					email: process.env.NEXT_PUBLIC_CLIENT_ID,
					password: 'default',
					token: token,
					refresh: 'false',
				})
				.then((response) => {
					const result = response.data?.data;

					Cookies.set('pmp-token', result.nik ?? '');
					Cookies.set('monev-token', result.accessToken ?? '');
					Cookies.set('user-id', result?.id);
					Cookies.set('type', result?.role.toString());

					if (result?.email === 'admin@imonev.com') {
						Cookies.set('type', '1');
					}

					setCurrentUser({
						nik: result?.nik,
						idMonev: result?.id,
						email: result?.email,
						name: result?.email,
						role: result?.roleMonev,
						accessToken: result?.accessToken,
					});

					setIsLoading(false);

					setTimeout(() => {
						router.push('/dashboard');
					}, 3000);
				})
				.catch((error: AxiosErrorResponse) => {
					setIsLoading(false);
					handleLogout(error);
				});
		}
		if (monevToken !== undefined) {
			router.push('/dashboard');
		}

		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [
		setIdUser,
		setModuleAccess,
		setTokenAccess,
		token,
		monevToken,
		tokenAccess,
	]);

	return (
		<Box
			m={4}
			display="flex"
			justifyContent="center"
			flexDir="column"
			textAlign="center"
			alignItems="center"
			p={4}
			rounded="md"
		>
			<Text mb={5} color="black" fontSize="md">
				{isLoading
					? 'Harap tunggu, sedang memvalidasi akun anda'
					: 'Success, sesaat lagi anda akan diarahkan pada IMONEV'}
			</Text>
			<Spinner position="relative" size="md" />
		</Box>
	);
};

Page.getLayout = (page) => {
	return <UnauthedAppLayout pageTitle="Validate">{page}</UnauthedAppLayout>;
};

export default Page;
