import { Box, Flex } from '@chakra-ui/react';
import { useQueryClient } from '@tanstack/react-query';
import { useAtom, useAtomValue } from 'jotai';
import Cookies from 'js-cookie';
import Head from 'next/head';
import { useRouter } from 'next/router';
import * as React from 'react';

import { useDesktopMode } from '@/hooks/useDesktopMode';
import { useAppToast } from '@/hooks/utils/useAppToast';
import useGetListLink from '@/hooks/utils/useGetListLink';

import Header from '@/components/layouts/auth/components/Header';
import Sidebar from '@/components/layouts/auth/components/Sidebar';

import { apiImonev } from '@/store/api';
import { biodataUser, quickRefreshBio } from '@/store/biodata';
import { sidebarAtom, sidebarLink } from '@/store/UI';

export interface AuthAppLayoutProps {
	children: React.ReactNode;
	pageTitle?: string;
	overridePageTitle?: boolean;
	bgColor?: string;
	showBanner?: boolean;
	imgProfile?: string;
}

/**
 * Layout for logged in user
 * @author Rohmad Eko Wahyudi
 *
 */
const AuthAppLayout: React.FC<AuthAppLayoutProps> = ({
	children,
	pageTitle = 'Page',
	overridePageTitle,
	bgColor,
	showBanner = false,
}) => {
	useDesktopMode();
	const pageTitleFormatted = overridePageTitle
		? pageTitle
		: `Portal | ${pageTitle}`;

	const listSidebarLink = useAtomValue(sidebarLink);
	const isOpenSideBar = useAtomValue(sidebarAtom);

	const handleGetLink = useGetListLink();

	React.useEffect(() => {
		if (listSidebarLink === null) {
			handleGetLink;
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [listSidebarLink]);

	const router = useRouter();
	const queryClientValue = useQueryClient();
	const { successToast, errorToast } = useAppToast();
	const bioUser = useAtomValue(biodataUser);
	const [quickRefresh, setQuickRefresh] = useAtom(quickRefreshBio);

	// eslint-disable-next-line react-hooks/exhaustive-deps
	async function handleSyncBiodata() {
		await apiImonev
			.post(`/api/v1/sign-in`, {
				email: Cookies.get('pmp-token'),
				refresh: 'true',
			})
			.then(() => {
				queryClientValue.invalidateQueries({
					queryKey: ['get-biodata-user'],
				});

				return successToast({
					description: 'Selamat datang ' + `${bioUser?.fullName ?? ''}`,
				});
			})
			.catch(() => {
				Cookies.remove('monev-token');
				Cookies.remove('pmp-token');
				Cookies.remove('user-id');
				Cookies.remove('type');
				errorToast({
					description: 'Session token sudah habis',
				});
				router.push('/');
			});
	}

	React.useEffect(() => {
		if (quickRefresh === false) {
			handleSyncBiodata();
			setQuickRefresh(true);
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [quickRefresh]);
	return (
		<>
			<Head>
				<title>{pageTitleFormatted}</title>
			</Head>
			<Flex w="100vw">
				<Sidebar showBanner={showBanner} />
				<Flex flexDirection="column" w="100%">
					<Box
						minW="full"
						maxW={
							isOpenSideBar
								? ['100%', '100%', '85%', '85%']
								: ['100%', '100%', '96%', '96%']
						}
						h="63px"
					>
						<Header />
					</Box>
					<Flex
						minW="full"
						maxW={
							isOpenSideBar
								? ['100%', '100%', '85%', '85%']
								: ['100%', '100%', '96%', '96%']
						}
						h="calc(100vh - 63px)"
						pb={['8', '0']}
					>
						<Box
							h="full"
							w="full"
							minW="full"
							maxW="full"
							overflow="auto"
							bg={bgColor ?? 'white'}
							p={0} // Reset padding
							m={0} // Reset margin
							boxSizing="border-box"
						>
							{children}
						</Box>
					</Flex>
				</Flex>
			</Flex>
		</>
	);
};

export default AuthAppLayout;
