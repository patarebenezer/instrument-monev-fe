/* eslint-disable sonarjs/cognitive-complexity */
import {
	Box,
	Button,
	Drawer,
	DrawerBody,
	DrawerCloseButton,
	DrawerContent,
	DrawerOverlay,
	Flex,
	Icon,
	IconButton,
	Link,
	Menu,
	Text,
	Tooltip,
	useDisclosure,
} from '@chakra-ui/react';
import axios from 'axios';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';
import Image from 'next/image';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';
import { BiMenu } from 'react-icons/bi';
import { HiChevronDoubleLeft, HiChevronDoubleRight } from 'react-icons/hi';
import { IconType } from 'react-icons/lib';
import {
	MdAirplaneTicket,
	MdArrowCircleRight,
	MdArrowDownward,
	MdArrowUpward,
	MdFolder,
	MdQrCode,
	MdSpaceDashboard,
	MdSupervisedUserCircle,
	MdVerifiedUser,
} from 'react-icons/md';

import { useDesktopMode } from '@/hooks/useDesktopMode';

import { sidebarAtom, sidebarLink } from '@/store/UI';
import { sidebarDropDown } from '@/store/ui/instruementShow';

import IMONEV_LOGO from '~/images/logo-imonev.svg';
import SidebarIcon from '~/images/sidebar2.png';

export type IconMap = {
	readonly MdSpaceDashboard: IconType;
	readonly MdAirplaneTicket: IconType;
	readonly MdSupervisedUserCircle: IconType;
	readonly MdVerifiedUser: IconType;
	readonly MdQrCode: IconType;
	readonly MdFolder: IconType;
	// Add more icons as needed
};

interface SidebarContentProps {
	isOpenSideBar: boolean;
}

export const SidebarContent = ({ isOpenSideBar }: SidebarContentProps) => {
	const router = useRouter();
	const [showSubMenu, setShowSubMenu] = useAtom(sidebarDropDown);
	const isAdmin =
		Cookies.get('type') === '1' || Cookies.get('type') === '3' ? true : false;
	const [listSidebarLink, _setListSidebarLink] = useAtom(sidebarLink);

	// eslint-disable-next-line unicorn/consistent-function-scoping
	const generateIconString = (iconName: string): IconType => {
		const iconMap: IconMap = {
			MdSpaceDashboard: MdSpaceDashboard,
			MdAirplaneTicket: MdAirplaneTicket,
			MdSupervisedUserCircle: MdSupervisedUserCircle,
			MdVerifiedUser: MdVerifiedUser,
			MdQrCode: MdQrCode,
			MdFolder: MdFolder,
			// Add more icons as needed
		};
		const IconComponent =
			iconMap[iconName as keyof IconMap] || MdSpaceDashboard;
		return IconComponent || MdSpaceDashboard;
	};

	return (
		<Flex
			mt={30}
			flexDir="column"
			w="full"
			alignItems={isOpenSideBar ? 'flex-start' : 'center'}
		>
			{isOpenSideBar === true && (
				<Flex
					justifyContent="center"
					w="full"
					alignItems="center"
					mb="3"
					mt="-3"
				>
					<Link href="/imonev">
						<Image
							src={IMONEV_LOGO.src}
							width={120}
							height={0}
							alt="imonev-logo"
						/>
					</Link>
				</Flex>
			)}
			{listSidebarLink?.map((link) => {
				const isHighlight = router.pathname.startsWith(link.href);
				const activeColor = 'green.600';

				return (
					<Menu key={link.name}>
						<Flex
							key={link.name}
							flexDir="column"
							py={3}
							borderLeft={isOpenSideBar ? '4px solid' : 0}
							color={isHighlight ? activeColor : 'blackAlpha.800'}
							borderLeftColor={isHighlight ? activeColor : 'white'}
							bgColor={isHighlight ? 'gray.100' : 'white'}
							w="full"
							justifyContent={isOpenSideBar ? 'flex-start' : 'center'}
						>
							<Tooltip
								isDisabled={isOpenSideBar}
								hasArrow
								ml={2}
								placement="right"
								label={link.name}
							>
								{link.roles?.length === 0 ? (
									<Link
										_hover={{
											color: activeColor,
										}}
										as={NextLink}
										href={link.href}
										pl={isOpenSideBar ? '14px' : 0}
									>
										<Flex
											align="center"
											justifyContent={isOpenSideBar ? 'left' : 'center'}
											gap={isOpenSideBar ? '14px' : 0}
										>
											<Icon
												as={generateIconString(link.icon)}
												fontSize="md"
												onClick={() => setShowSubMenu(!showSubMenu)}
											/>
											{link?.subMenus !== undefined &&
											link?.subMenus?.length > 0 ? (
												<Flex
													justifyContent="space-between"
													w={isOpenSideBar ? 'full' : 'auto'}
													alignItems="center"
												>
													{isOpenSideBar ? (
														<>
															<Text
																fontSize={{ base: '12px', md: '13px' }}
																fontWeight={500}
																onClick={() => setShowSubMenu(!showSubMenu)}
																display={isOpenSideBar ? 'block' : 'none'}
															>
																{link.name}
															</Text>
															<IconButton
																colorScheme="green"
																w={2}
																h={4}
																mr={3}
																onClick={() => setShowSubMenu(!showSubMenu)}
																aria-label="updown"
																icon={
																	showSubMenu === true ? (
																		<Icon as={MdArrowUpward} />
																	) : (
																		<Icon as={MdArrowDownward} />
																	)
																}
															/>
														</>
													) : null}
												</Flex>
											) : (
												<Text
													fontSize={{ base: '12px', md: '13px' }}
													fontWeight={500}
													display={isOpenSideBar ? 'block' : 'none'}
												>
													{link.name}
												</Text>
											)}
										</Flex>
									</Link>
								) : (
									<>
										{isAdmin === true ? (
											<Link
												pl={isOpenSideBar ? '14px' : 0}
												onClick={() => {
													router.push(link.href);
												}}
												_hover={{
													color: activeColor,
													textDecoration: 'none',
												}}
											>
												<Flex
													align="center"
													justifyContent={isOpenSideBar ? 'left' : 'center'}
													gap={isOpenSideBar ? '14px' : 0}
												>
													<Icon
														as={generateIconString(link.icon)}
														fontSize="md"
														onClick={() => setShowSubMenu(!showSubMenu)}
													/>
													<Text
														fontSize={{ base: '12px', md: '13px' }}
														fontWeight={500}
														display={isOpenSideBar ? 'block' : 'none'}
													>
														{link.name}
													</Text>
												</Flex>
											</Link>
										) : null}
									</>
								)}
							</Tooltip>
						</Flex>
						{showSubMenu ? (
							<>
								{link?.subMenus !== undefined && link?.subMenus?.length > 0 && (
									<Menu>
										<Flex
											justifyContent="flex-start"
											ml={isOpenSideBar ? '10' : '0'}
											mb="1"
											flexDir="column"
										>
											{link?.subMenus?.map((item) => {
												const isEquals = router.pathname.startsWith(item.href);

												return (
													<Flex
														key={item.id}
														flexDir="column"
														color={isEquals ? activeColor : 'blackAlpha.800'}
														borderLeftColor={isEquals ? activeColor : 'white'}
														py="5px"
														h="25px"
														my="1"
														gap="8"
														w="full"
													>
														<Tooltip
															isDisabled={isOpenSideBar}
															hasArrow
															ml={2}
															placement="right"
															label={item.name}
														>
															<Button
																variant="link"
																onClick={() => {
																	router
																		.push({
																			pathname: item.href,
																			query: {
																				type: item.type,
																				title: item.name,
																			},
																		})
																		.then();
																}}
																size="sm"
																_hover={{
																	color: activeColor,
																}}
																textAlign={isOpenSideBar ? 'left' : 'center'}
																justifyContent={
																	isOpenSideBar ? 'flex-start' : 'center'
																}
																pl={isOpenSideBar ? '14px' : 0}
															>
																{isOpenSideBar ? (
																	<Text
																		fontSize={{ base: '12px', md: '13px' }}
																		fontWeight={500}
																		display={isOpenSideBar ? 'block' : 'none'}
																	>
																		{item.name}
																	</Text>
																) : (
																	<Flex
																		align="center"
																		justifyContent="center"
																		gap="14px"
																	>
																		<Icon
																			fontSize="md"
																			as={MdArrowCircleRight}
																		/>
																	</Flex>
																)}
															</Button>
														</Tooltip>
													</Flex>
												);
											})}
										</Flex>
									</Menu>
								)}
							</>
						) : null}
					</Menu>
				);
			})}
		</Flex>
	);
};

const SidebarMenus = () => {
	const [isOpenSideBar, setIsOpenSideBar] = useAtom(sidebarAtom);

	return (
		<Flex h="full" w="full" flexDir="column" justify="space-between">
			<SidebarContent isOpenSideBar={isOpenSideBar} />
			<Box w="full">
				<Button
					w="full"
					color="blackAlpha.600"
					display={isOpenSideBar ? 'block' : 'none'}
					fontSize="xs"
					bg="gray.50"
					_hover={{ bg: 'gray.50' }}
					onClick={() => {
						return axios
							.get(`${process.env.NEXT_PUBLIC_FILE_PANDUAN}`, {
								responseType: 'blob',
							})
							.then((response) => {
								window.open(URL.createObjectURL(response.data));
							});
					}}
				>
					Info Panduan
				</Button>
				<Text
					textAlign="center"
					display={isOpenSideBar ? 'block' : 'none'}
					fontSize="xs"
					color="blackAlpha.600"
					bg="gray.50"
				>
					IMONEV Kemenag RI Versi 2.0
				</Text>
				<IconButton
					display={['none', 'block']}
					w="full"
					borderRadius="0"
					aria-label="Toggle Sidebar"
					icon={
						<Icon
							as={isOpenSideBar ? HiChevronDoubleLeft : HiChevronDoubleRight}
						/>
					}
					onClick={() => setIsOpenSideBar(!isOpenSideBar)}
				/>
			</Box>
		</Flex>
	);
};

const MobileDrawerMenus = () => {
	const { isOpen, onOpen, onClose } = useDisclosure();
	const [_, setIsOpenSideBar] = useAtom(sidebarAtom);

	const router = useRouter();

	React.useEffect(() => {
		setIsOpenSideBar(true);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	React.useEffect(() => {
		const handleRouteChange = () => {
			onClose();
		};

		router.events.on('routeChangeStart', handleRouteChange);

		return () => {
			router.events.off('routeChangeStart', handleRouteChange);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<>
			<Flex
				position="fixed"
				h="full"
				alignItems="flex-end"
				bottom="2"
				left="2"
				zIndex={1}
			>
				<IconButton
					aria-label="Toggle Menu"
					icon={<Icon as={BiMenu} />}
					colorScheme="green"
					onClick={onOpen}
				/>
			</Flex>
			<Drawer isOpen={isOpen} placement="right" onClose={onClose}>
				<DrawerOverlay />
				<DrawerContent>
					<DrawerCloseButton />
					<DrawerBody p="0">
						<SidebarMenus />
					</DrawerBody>
				</DrawerContent>
			</Drawer>
		</>
	);
};

interface SidebarProps {
	showBanner?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ showBanner = false }) => {
	const [desktopMode] = useDesktopMode();
	const [isOpenSideBar] = useAtom(sidebarAtom);

	if (!desktopMode) {
		return <MobileDrawerMenus />;
	}

	return (
		<Flex
			pos="sticky"
			minW={isOpenSideBar ? '15%' : '4%'}
			maxW={isOpenSideBar ? '15%' : '4%'}
			bg="white"
			borderRight="1px solid"
			borderRightColor="gray.200"
		>
			{showBanner ? (
				<Box background="linear-gradient(to bottom, #D9EEDB, #FBFEFC)" w="100%">
					<Box mt={10} px={4}>
						<Image
							src={SidebarIcon}
							alt="Sidebar"
							style={{ objectFit: 'contain' }}
						/>
					</Box>
					<Box ml={8}>
						<Text fontSize="4xl" fontWeight="700">
							IMONEV
						</Text>
						<Text color="gray.600" fontSize="sm" mb={10} pr={4}>
							Pengisian Instrumen PMU MEQR
						</Text>
						<Text color="gray.900" fontSize="sm">
							Kementerian Agama Republik Indonesia
						</Text>
					</Box>
				</Box>
			) : (
				<SidebarMenus />
			)}
		</Flex>
	);
};

export default Sidebar;
