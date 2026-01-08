import { Box, Flex, Spinner, Text } from '@chakra-ui/react';
import { useAtomValue } from 'jotai';
import dynamic from 'next/dynamic';
import React, { useEffect } from 'react';

import { useUserBiodata } from '@/hooks/biodata/useUserBiodata';
import { useGetDataKecamatan } from '@/hooks/utils/useGetDataKecamatan';
import { useGetDataProvinsi } from '@/hooks/utils/useGetDataProvinsi';
import { useGetKabupaten } from '@/hooks/utils/useGetKabupaten';

import AuthAppLayout from '@/components/layouts/auth/AuthAppLayout';

import { biodataUser } from '@/store/biodata';

import { NextPageWithLayout } from '@/types/declarations/page';

const ProfileComponent = dynamic(
	() => import('@/components/profile/ProfileComponent'),
	{
		ssr: false,
	}
);

const Profile: NextPageWithLayout = () => {
	const value = useAtomValue(biodataUser);

	const userData = useUserBiodata();

	const { isLoading: loadProvinsi } = useGetDataProvinsi();
	const { isLoading: loadKabupaten } = useGetKabupaten();
	const { isLoading: loadKecamatan } = useGetDataKecamatan();

	useEffect(() => {
		if (!value || !loadProvinsi || !loadKabupaten || !loadKecamatan) {
			userData;
			return;
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [loadProvinsi, loadKabupaten, loadKecamatan]);

	return (
		<Box w="full">
			{value === undefined ? (
				<Flex flexDir="row" alignItems="center">
					<Text fontSize="3xl" fontWeight={600} lineHeight="36px">
						Akun
					</Text>
					<Spinner mx={5} />
				</Flex>
			) : (
				<Flex flexDirection="column" py={['27']} px={['38']}>
					<Text fontSize={['xl', '3xl']} fontWeight={600} lineHeight="36px">
						Akun
					</Text>
					<ProfileComponent user={value} />
				</Flex>
			)}
		</Box>
	);
};

Profile.getLayout = (page) => {
	return (
		<AuthAppLayout pageTitle="Dashboard" bgColor="GreenPrimary.50">
			{page}
		</AuthAppLayout>
	);
};

export default Profile;
