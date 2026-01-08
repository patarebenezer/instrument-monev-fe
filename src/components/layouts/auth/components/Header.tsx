import {
	Badge,
	Divider,
	Flex,
	Grid,
	GridItem,
	Icon,
	IconButton,
	Image as ChakraImage,
	Menu,
	MenuButton,
	MenuItem,
	MenuList,
	Stack,
	Text,
	Tooltip,
} from '@chakra-ui/react';
import { useAtomValue } from 'jotai';
import Cookies from 'js-cookie';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import * as React from 'react';
import { IoMdExit } from 'react-icons/io';
import { IoSettings } from 'react-icons/io5';
import { MdOutlineGridView, MdSupervisorAccount } from 'react-icons/md';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';
import { biodataUser } from '@/store/biodata';
import { sidebarAtom } from '@/store/UI';

import { Biodata } from '@/types/biodata';

import AMAN_LOGO from '~/images/logo_aman_new_putih.png';
import IMONEV_LOGO from '~/images/logo-imonev.svg';
import PMP_LOGO from '~/images/logo-pmp-without-text.svg';

interface HeaderProps {
	withSidebar?: boolean;
	data?: Biodata | null;
}

const Header: React.FC<HeaderProps> = () => {
	const dataBiodata = useAtomValue(biodataUser);
	const router = useRouter();
	const isMenuApp = true;
	const { successToast, errorToast } = useAppToast();
	const isOpenSideBar = useAtomValue(sidebarAtom);

	const handleLogout = async () => {
		if (process.env.NEXT_PUBLIC_SSO_CONFIG?.toString() === 'ON') {
			await apiImonev
				.get(`/api/v1/sign-out-sso`, {
					headers: {
						Authorization: 'bearer ' + Cookies.get('monev-token'),
					},
				})
				.then(() => {
					successToast({
						title: `Berhasil keluar`,
					});
					router.push('/');
				})
				.catch(() => {
					errorToast({
						title: `Terjadi kesalahan, tolong hapus semua cookies di site ini`,
					});
				});
			Cookies.remove('monev-token');
			Cookies.remove('pmp-token');
			Cookies.remove('user-id');
			Cookies.remove('type');
		} else {
			Cookies.remove('monev-token');
			Cookies.remove('pmp-token');
			Cookies.remove('user-id');
			Cookies.remove('type');
			Cookies.remove('__Secure-next-auth.session-token');
			successToast({
				title: `Berhasil keluar`,
			});
		}
		return router.push('/');
	};

	return (
		<Flex
			height="63px"
			alignItems="center"
			bg="white"
			w="full"
			borderBottom="1px solid"
			borderBottomColor="gray.200"
			justifyContent="space-between"
		>
			<Flex cursor="pointer">
				<Stack
					justify="center"
					ml="20px"
					mr="10px"
					alignSelf="center"
					h={{ base: '8px', md: '20px' }}
				>
					{isOpenSideBar === false && (
						<Link href="/imonev">
							<Image
								src={IMONEV_LOGO.src}
								width={120}
								height={0}
								alt="imonev-logo"
							/>
						</Link>
					)}
				</Stack>
			</Flex>
			<Stack
				justify="center"
				mr="20px"
				alignSelf="center"
				h={{ base: '8px', md: '20px' }}
			>
				<Flex w="full" gap={3} alignItems="center">
					<Flex w="full" flexDir="column" textAlign="end">
						<Text fontWeight="semibold">{dataBiodata?.fullName}</Text>
						<Flex w="full" justifyContent="flex-end">
							<Badge
								maxW="fit-content"
								px={2}
								textAlign="end"
								fontWeight="light"
								bg="green.600"
								fontSize="small"
								color="white"
							>
								{dataBiodata?.pelakuPerjadin}
							</Badge>
						</Flex>
					</Flex>
					{isMenuApp && (
						<Menu>
							<MenuButton
								as={IconButton}
								bg="transparent"
								_hover={{
									bg: 'GreenPrimary.50',
								}}
								borderRadius="full"
								icon={
									<Icon
										as={MdOutlineGridView}
										size={6}
										boxSize={6}
										color="GreenPrimary.500"
									/>
								}
							></MenuButton>
							<MenuList
								as={Grid}
								display="grid"
								w="full"
								textAlign="center"
								templateColumns="repeat(2, 1fr)"
								px={2}
							>
								<GridItem as={Flex} justifyContent="center">
									<Tooltip label="AMAN">
										<MenuItem
											as={Link}
											display="flex"
											href={process.env.NEXT_PUBLIC_AMAN_CLIENT_URL ?? ''}
											target="_blank"
											justifyContent="center"
											alignItems="center"
											pb="-5"
										>
											<ChakraImage
												pb="-5"
												src={AMAN_LOGO.src}
												width={14}
												height={5}
											/>
										</MenuItem>
									</Tooltip>
								</GridItem>
								<GridItem as={Flex} justifyContent="center">
									<Tooltip label="PMP">
										<MenuItem
											as={Link}
											display="flex"
											href={process.env.NEXT_PUBLIC_PMP_CLIENT_URL ?? ''}
											target="_blank"
											justifyContent="center"
										>
											<ChakraImage src={PMP_LOGO.src} width={10} height={10} />
										</MenuItem>
									</Tooltip>
								</GridItem>
								<GridItem as={Flex} justifyContent="center">
									<Tooltip label="IMONEV">
										<MenuItem
											as={Link}
											display="flex"
											href="/imonev"
											target="_blank"
											justifyContent="center"
										>
											<ChakraImage
												src={IMONEV_LOGO.src}
												width={16}
												height={12}
											/>
										</MenuItem>
									</Tooltip>
								</GridItem>
							</MenuList>
						</Menu>
					)}
					<Menu>
						<MenuButton>
							<ChakraImage
								src={dataBiodata?.patchAvatar}
								width={10}
								minW={10}
								height={10}
								minH={10}
								_hover={{
									cursor: 'pointer',
								}}
								alt=""
								style={{
									objectFit: 'cover',
									borderRadius: '50%',
									backgroundColor: 'green',
								}}
							/>
						</MenuButton>
						<MenuList>
							<MenuItem as={Link} href="/profile">
								<Icon
									as={MdSupervisorAccount}
									color="green.500"
									size={4}
									boxSize={4}
									mr={2}
								/>
								Profile
							</MenuItem>
							<Divider />
							<MenuItem
								as={Link}
								onClick={handleLogout}
								href={`${process.env.NEXT_PUBLIC_PMP_CLIENT_URL}/my-profile`}
							>
								<Icon
									as={IoSettings}
									color="green.500"
									size={4}
									boxSize={4}
									mr={2}
								/>
								Pengaturan
							</MenuItem>
							<MenuItem as={Link} onClick={handleLogout} href="/">
								<Icon
									as={IoMdExit}
									color="green.500"
									size={4}
									boxSize={4}
									mr={2}
								/>
								Keluar
							</MenuItem>
						</MenuList>
					</Menu>
				</Flex>
			</Stack>
		</Flex>
	);
};

export default Header;
