import {
	Box,
	Button,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalFooter,
	ModalHeader,
	ModalOverlay,
	Text,
	useDisclosure,
} from '@chakra-ui/react';
import { useAtom, useAtomValue } from 'jotai';
import Cookies from 'js-cookie';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

import { useUserBiodata } from '@/hooks/biodata/useUserBiodata';
import { useGetDataKecamatan } from '@/hooks/utils/useGetDataKecamatan';
import { useGetDataProvinsi } from '@/hooks/utils/useGetDataProvinsi';
import { useGetKabupaten } from '@/hooks/utils/useGetKabupaten';

import AuthAppLayout from '@/components/layouts/auth/AuthAppLayout';

import { currentUserAtom } from '@/store/auth';
import { biodataUser } from '@/store/biodata';
import { sidebarLink } from '@/store/UI';
import { instrumentShow, tokenModalShow } from '@/store/ui/instruementShow';

import { NextPageWithLayout } from '@/types/declarations/page';

const DashboardAdmin = dynamic(
	() => import('@/components/dashboard/DashboardAdmin'),
	{
		ssr: false,
	}
);

const DashboardUser = dynamic(
	() => import('@/components/dashboard/DashboardUser'),
	{
		ssr: false,
	}
);

export type dataPropsInstrument = {
	params: {
		id: string;
	};
	query: {
		form: string;
		name: string;
	};
	name: string;
};

export interface dataPropsInstrument2 {
	id: number;
	name: string;
	type: string;
	href: string;
}

const MainDashboardPage: NextPageWithLayout = () => {
	const currentUser = useAtomValue(currentUserAtom);
	const [showModalToken, setShowModalToken] = useAtom(tokenModalShow);
	const [showComponent, setShowComponent] = useAtom(instrumentShow);
	const [listSidebarLink, _setListSidebarLink] = useAtom(sidebarLink);

	const isAdmin =
		Cookies.get('type') === '1' || Cookies.get('type') === '3' ? true : false;

	const userData = useUserBiodata();
	const router = useRouter();
	const { isOpen, onOpen, onClose } = useDisclosure();
	const bioUser = useAtomValue(biodataUser);

	const { isLoading: loadProvinsi } = useGetDataProvinsi();
	const { isLoading: loadKabupaten } = useGetKabupaten();
	const { isLoading: loadKecamatan } = useGetDataKecamatan();

	useEffect(() => {
		if (
			currentUser === undefined ||
			loadProvinsi === false ||
			loadKabupaten === false ||
			loadKecamatan === false
		) {
			userData;
			return;
		}

		if (currentUser?.role === 1) {
			Cookies.set('type', '1');
		}

		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		const timer1 = setTimeout(() => {
			if (
				bioUser?.ttd_pelaku_perjadin !== undefined &&
				bioUser?.ttd_pelaku_perjadin?.length > 0
			) {
				return;
			} else {
				onOpen();
			}
		}, 15_000);

		return () => {
			clearTimeout(timer1);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [bioUser?.ttd_pelaku_perjadin]);

	return (
		<AuthAppLayout pageTitle="Dashboard" bgColor="GreenPrimary.50">
			<Box maxW="full">
				{isAdmin === true ? (
					<DashboardAdmin bioUser={bioUser} data={listSidebarLink} />
				) : (
					<DashboardUser
						bioUser={bioUser}
						setShowModalToken={setShowModalToken}
						showModalToken={showModalToken}
						showComponent={showComponent}
						data={showComponent ? listSidebarLink : null}
						setShowComponent={setShowComponent}
					/>
				)}

				{/* TTD Modal */}
				<Modal colorScheme="white" isOpen={isOpen} onClose={onClose}>
					<ModalOverlay />
					<ModalContent>
						<ModalHeader>Pemberitahuan</ModalHeader>
						<ModalCloseButton />
						<ModalBody pb={6}>
							Lengkapi data biodata Anda terutama tanda tangan Anda, sebelum
							mengisi instrumen yang ada..!
						</ModalBody>

						<ModalFooter display="flex" flexDir="column">
							<Button
								colorScheme="green"
								mr={3}
								w="full"
								size="sm"
								onClick={() => router.push('/profile')}
							>
								Lengkapi Biodata Sekarang
							</Button>
							<Text fontSize="x-small" textAlign="start" w="full">
								***klik tombol diatas untuk melengkapi biodata
							</Text>
						</ModalFooter>
					</ModalContent>
				</Modal>
			</Box>
		</AuthAppLayout>
	);
};

export default MainDashboardPage;
