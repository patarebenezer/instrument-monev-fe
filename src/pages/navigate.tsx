/* eslint-disable sonarjs/no-duplicated-branches */
import { Box, Spinner, Text } from '@chakra-ui/react';
import { useQueryClient } from '@tanstack/react-query';
import { useAtom, useSetAtom } from 'jotai';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

import { useInputToken } from '@/hooks/kuisioner/useInputToken';

import UnauthedAppLayout from '@/components/layouts/public/UnauthedAppLayout';

import { accessTokenClient, currentUserAtom } from '@/store/auth';
import { formNameSelectedAtom } from '@/store/instrument';

import { NextPageWithLayout } from '@/types/declarations/page';

/**
 * Get Token SSO
 * and process redirect to /validate/login
 *
 * @return {ReactNode}
 */

const Page: NextPageWithLayout = () => {
	const router = useRouter();

	const { id, kode, nik, monev_token, role, email, token_form } = router.query;
	const { mutate: tokenValue } = useInputToken();

	const queryClient = useQueryClient();

	Cookies.set('pmp-token', nik?.toString() ?? '');
	Cookies.set('monev-token', monev_token?.toString() ?? '');
	Cookies.set('user-id', id?.toString() ?? '');
	Cookies.set('type', role?.toString() ?? '');

	const [_, setTokenAccess] = useAtom(accessTokenClient);
	const setCurrentUser = useSetAtom(currentUserAtom);
	const setTitle = useSetAtom(formNameSelectedAtom);

	const [isLoading, setIsloading] = useState<boolean>(true);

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

	useEffect(() => {
		if (
			!!kode &&
			kode?.toString().length > 0 &&
			!!monev_token &&
			monev_token?.toString().length > 0
		) {
			setTokenAccess(monev_token?.toString() ?? '');
			setCurrentUser({
				nik: nik?.toString(),
				idMonev: id?.toString(),
				email: email?.toString(),
				name: email?.toString(),
				role: role?.toString(),
				accessToken: monev_token?.toString(),
			});

			setTimeout(() => {
				setIsloading(false);
			}, 1000);

			tokenValue(
				{
					token: token_form?.toString() ?? '',
				},
				{
					onSuccess: async () => {
						return await queryClient.invalidateQueries({
							queryKey: ['get-biodata-user'],
						});
					},
				}
			);
		} else {
			setIsloading(false);
			router.push('/dashboard');
		}

		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [
		email,
		id,
		kode,
		monev_token,
		nik,
		role,
		router,
		setCurrentUser,
		setTitle,
		setTokenAccess,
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
