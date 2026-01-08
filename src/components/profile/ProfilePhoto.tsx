import {
	Button,
	Card,
	CardBody,
	Icon,
	Image,
	Text,
	Tooltip,
} from '@chakra-ui/react';
import { useQueryClient } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import React from 'react';
import { MdSync } from 'react-icons/md';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { Biodata } from '@/types/biodata';
interface ProfilePhotoProps {
	user: Biodata | null;
}

const ProfilePhoto = ({ user }: ProfilePhotoProps) => {
	const router = useRouter();
	const { successToast, errorToast } = useAppToast();
	const queryClient = useQueryClient();

	// eslint-disable-next-line unicorn/consistent-function-scoping
	async function handleSyncBiodata() {
		await apiImonev
			.post(`/api/v1/sign-in`, {
				email: Cookies.get('pmp-token'),
				refresh: 'true',
			})
			.then(() => {
				queryClient.invalidateQueries({
					queryKey: ['get-biodata-user'],
				});
				successToast({
					description: 'Success update biodata!',
				});

				return router.push('/dashboard');
			})
			.catch(() => {
				errorToast({
					description: 'Terjadi kesalahan',
				});
			});
	}

	const isSSO = process.env.NEXT_PUBLIC_SSO_CONFIG === 'ON';

	return (
		<Card
			display="flex"
			justifyContent="center"
			alignItems="center"
			textAlign="center"
			w={['full', 'full', 'full', 300]}
			h={250}
		>
			<CardBody
				display="flex"
				flexDir="column"
				justifyContent="center"
				alignItems="center"
				textAlign="center"
			>
				<Image
					src={user?.patchAvatar}
					width={100}
					height={100}
					alt=""
					style={{
						objectFit: 'cover',
						borderRadius: '50%',
						backgroundColor: 'green',
					}}
				/>
				<Text fontSize="medium" fontWeight="bold" pt="2">
					{user?.fullName}
				</Text>
				<Text fontSize={['sm', 'sm', 'md', 'md']} fontWeight="light">
					Peserta Perjadin
				</Text>
				{isSSO === true && (
					<Tooltip label="Sync Biodata dari PMP">
						<Button
							bg="GreenPrimary.400"
							position="absolute"
							top={3}
							right={3}
							_hover={{ bg: 'green.500' }}
							color="white"
							onClick={() => handleSyncBiodata()}
						>
							<Icon as={MdSync} />
						</Button>
					</Tooltip>
				)}
			</CardBody>
		</Card>
	);
};

export default ProfilePhoto;
