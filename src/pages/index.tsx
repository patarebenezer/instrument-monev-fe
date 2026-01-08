import {
	Box,
	Button,
	Card,
	Center,
	Divider,
	Flex,
	HStack,
	Icon,
	IconButton,
	Image,
	Link,
	List,
	ListItem,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalFooter,
	ModalHeader,
	ModalOverlay,
	Stack,
	Text,
	Tooltip,
	useDisclosure,
} from '@chakra-ui/react';
import axios from 'axios';
import { GetServerSidePropsContext } from 'next';
import { ReactNode } from 'react';
import * as React from 'react';
import { BsFacebook, BsInstagram, BsWhatsapp, BsYoutube } from 'react-icons/bs';
import { IoClose, IoMenuOutline } from 'react-icons/io5';
import { MdArrowBack, MdArrowForward, MdLockOutline } from 'react-icons/md';

import ChatWidget from '@/components/dashboard/ChatWidget';
import AppLayout from '@/components/layouts/public/AppLayout';

import { NextPageWithLayout } from '@/types/declarations/page';

import BerandaBg1 from '~/images/bg-landing-1.png';
import InfoSSOImage from '~/images/img-popup-info-sso.png';
import About1 from '~/images/landing-list.png';
import LandingIcon from '~/images/landing-logo-1.svg';
import KemenagLogo from '~/images/logo-kemenag.png';
import PMPLogo from '~/images/logo-pmp.png';
import MadrasahLogo from '~/images/madrasah_reform.png';
import Home from '~/images/mini-header.png';
import Panduan from '~/images/panduan-page.png';
import Pesawat from '~/images/pesawat.svg';
import About from '~/images/tentang-page.png';

const Links = [
	{
		label: 'Beranda',
		key: 'beranda',
	},
	{
		label: 'Tentang',
		key: 'tentang',
	},
	{
		label: 'Panduan',
		key: 'panduan',
	},
];

const NavLink = ({
	children,
	link,
	isHighlight,
}: {
	children: ReactNode;
	link: string;
	isHighlight?: boolean;
}) => (
	<Link
		href={link}
		textDecor="none"
		pb={2}
		borderBottom={isHighlight ? '1px solid green' : ''}
	>
		{children}
	</Link>
);

export const getServerSideProps = async (
	context: GetServerSidePropsContext
) => {
	const cookies = context.req.headers.cookie?.split(';');
	const isAuthenticated = !!cookies?.map((item: string) =>
		item.includes('monev-token')
	);

	return {
		props: {
			isAuthenticated,
		},
	};
};

const IndexPage: NextPageWithLayout = () => {
	const [isOpenModal, setIsOpenModal] = React.useState<boolean>(false);
	const [isOpenModalInfo, setIsOpenModalInfo] = React.useState<boolean>(false);
	const { isOpen, onOpen, onClose } = useDisclosure();
	const box = React.useRef<HTMLDivElement | null>(null);
	const [scrollTop, setScrollTop] = React.useState(0);

	const onCloseModalInfo = () => {
		setIsOpenModal(false);
	};

	const onCloseModal = () => {
		setIsOpenModal(false);
	};

	React.useEffect(() => {
		const handleScroll = () => {
			setScrollTop(window.scrollY);
		};

		window.addEventListener('scroll', handleScroll);

		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	}, []);

	React.useEffect(() => {
		const timer1 = setTimeout(() => {
			setIsOpenModal(true);
		}, 5000);

		return () => {
			clearTimeout(timer1);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<>
			<ChatWidget />
			<Box
				ref={box}
				w="full"
				bg="linear-gradient(176.14deg, #F1FEF3 31.05%, #FBFEFC 96.84%)"
			>
				<Box
					zIndex="99"
					top={0}
					left={0}
					right={0}
					px={scrollTop ? [5, 5, 10, 10] : [5, 5, 20, 20]}
					pb={scrollTop ? 5 : [5, 5, 10, 10]}
					pt={scrollTop > 5 ? 5 : 10}
					position="sticky"
					bg={
						scrollTop > 5
							? 'linear-gradient(176.14deg, #F1FEF3 31.05%, #FBFEFC 96.84%)'
							: 'transparent'
					}
				>
					<Flex
						h={[8, 8, 12, 12]}
						alignItems="center"
						justifyContent="space-between"
					>
						<IconButton
							size="md"
							icon={
								isOpen ? (
									<Center>
										<IoClose />
									</Center>
								) : (
									<Center>
										<IoMenuOutline />
									</Center>
								)
							}
							aria-label="Open Menu"
							display={{ md: 'none' }}
							onClick={isOpen ? onClose : onOpen}
							bg="none"
						/>
						<HStack spacing={8} alignItems="center">
							<Box display="flex" flexDirection="row" alignItems="center">
								<Image
									src={LandingIcon.src}
									width={[200, 200, 230, 230]}
									height="0"
									style={{ height: 'auto' }}
									alt="login_image_1"
								/>
							</Box>
						</HStack>
						<HStack as="nav" spacing={8} display={{ base: 'none', md: 'flex' }}>
							{Links.map((link) => {
								return (
									<NavLink key={link.key} link={'#' + link.key}>
										{link.label}
									</NavLink>
								);
							})}
							<Tooltip
								label={
									process.env.NEXT_PUBLIC_SSO_CONFIG?.toString() === 'ON'
										? 'Lakukan Pendaftaran Melalui Aplikasi PMP, Pastikan Data Anda Benar dan Sesuai'
										: ''
								}
								placement="bottom-end"
							>
								{process.env.NEXT_PUBLIC_SSO_CONFIG?.toString() === 'ON' ? (
									<Link
										href={
											process.env.NEXT_PUBLIC_PMP_CLIENT_URL +
											`/login?clientId=${process.env.NEXT_PUBLIC_CLIENT_ID}`
										}
									>
										<Button
											key="Login"
											px={5}
											color="green.400"
											borderColor="green.400"
											border="1px solid green"
											bg="transparent"
											py={1}
											rounded="md"
											_hover={{
												textDecoration: 'none',
												bg: 'transparent',
												color: 'green',
												border: '1px solid green',
											}}
											leftIcon={<Icon as={MdLockOutline} />}
										>
											Login SSO
										</Button>
									</Link>
								) : (
									<Link href="/imonev/login">
										<Button
											key="Login"
											px={5}
											color="green.400"
											borderColor="green.400"
											border="1px solid green"
											bg="transparent"
											py={1}
											rounded="md"
											_hover={{
												textDecoration: 'none',
												bg: 'transparent',
												color: 'green',
												border: '1px solid green',
											}}
											leftIcon={<Icon as={MdLockOutline} />}
										>
											Masuk
										</Button>
									</Link>
								)}
							</Tooltip>
						</HStack>
					</Flex>

					{isOpen ? (
						<Box pb={4} pt={7} display={{ md: 'none' }}>
							<Stack as="nav" spacing={4}>
								{Links.map((link) => {
									return (
										<NavLink key={link.key} link={'#' + link.key}>
											{link.label}
										</NavLink>
									);
								})}

								{process.env.NEXT_PUBLIC_SSO_CONFIG?.toString() === 'ON' ? (
									<Link
										href={
											process.env.NEXT_PUBLIC_PMP_CLIENT_URL +
											`/login?clientId=${process.env.NEXT_PUBLIC_CLIENT_ID}`
										}
									>
										<Button
											key="Login"
											w="full"
											size="sm"
											px={2}
											colorScheme="green"
											py={1}
											rounded="md"
											_hover={{
												textDecoration: 'none',
												bg: 'green',
											}}
											leftIcon={<Icon as={MdLockOutline} />}
										>
											Login SSO
										</Button>
									</Link>
								) : (
									<Link href="/imonev/login">
										<Button
											key="Login"
											w="full"
											size="sm"
											px={2}
											colorScheme="green"
											py={1}
											rounded="md"
											_hover={{
												textDecoration: 'none',
												bg: 'green',
											}}
										>
											Masuk
										</Button>
									</Link>
								)}
							</Stack>
						</Box>
					) : null}
				</Box>
				<Box
					id="beranda"
					position="relative"
					minHeight="100vh"
					mt={[10, 10, 30, 30]}
					p={[5, 5, 10, 24]}
					display="flex"
					flexDirection="column"
					maxW={['auto', '1440px', 'full', 'full']}
					m="auto"
					h={['xl', 'xl', '2xl', '2xl']}
					justifyContent="center"
					backgroundImage={BerandaBg1.src}
					backgroundSize="cover"
				>
					<Image src={Home.src} width={285} height={7} alt="home" />
					<Text as="b" fontSize={['2xl', '2xl', '5xl', '5xl']}>
						Pengisian Instrumen
					</Text>
					<Text as="b" fontSize={['2xl', '2xl', '5xl', '5xl']}>
						PMU MEQR
					</Text>
					<Text
						maxW={['full', 'full', 700, 700]}
						fontSize={['md', 'xl', 'xl', '2xl']}
					>
						Aplikasi Kementerian Agama Republik Indonesia, baik untuk Instrumen
						Monitoring maupun Instrumen Lainnya. Dengan Aplikasi ini proses
						pelaporan menjadi lebih mudah dan nyaman.
					</Text>
					<Box pt={12}>
						<Button
							colorScheme="green"
							w={['100%', '100%', '30%', '30%']}
							leftIcon={
								<Image src={Pesawat.src} width={15} height={5} alt="pesawat" />
							}
						>
							Instrumen PMU MEQR
						</Button>
					</Box>
				</Box>
				<Box
					id="tentang"
					minHeight="70vh"
					w="full"
					p={[5, 5, 10, 24]}
					display="flex"
					flexDirection="column"
					bg="white"
				>
					<Image src={About.src} width={285} height={0} alt="about" />
					<Flex flexDir={['column', 'column', 'column', 'row']}>
						<Box
							w="full"
							display="flex"
							justifyContent="center"
							flexDir="column"
						>
							<Box py={6}>
								<Text as="b" fontSize={['xl', '2xl', '5xl', '5xl']}>
									Instrumen PMU MEQR
								</Text>
							</Box>
							<Box py={6}>
								<Text fontSize={['md', 'xl', 'xl', '2xl']}>
									Aplikasi Manajemen Pengisian Instrumen Monitoring. Dengan
									Instrumen Monitoring, pelaporan menjadi mudah dan nyaman.
								</Text>
							</Box>
						</Box>

						<Flex
							flexDir="column"
							w="full"
							pl={[0, 25]}
							justifyContent="center"
							alignItems="center"
						>
							<Box position="relative" right={0} pb={5}>
								<Image
									src={About1.src}
									mt={['-20', '-20', '0', '0']}
									mr={['0', '0', '0', '0']}
									width={['full', 785]}
									height={[345, 548]}
									backgroundSize="cover"
									alt="about-1"
									style={{ paddingLeft: '3px' }}
								/>
							</Box>
						</Flex>
					</Flex>
				</Box>
				<Box
					id="panduan"
					minHeight="full"
					p={[5, 5, 10, 24]}
					display="flex"
					flexDirection="column"
					backgroundColor="green.50"
				>
					<Image src={Panduan.src} width={285} height={0} alt="panduan-page" />
					<Text
						as="b"
						textAlign={['center', 'center', 'left', 'left']}
						fontSize={['xl', '2xl', '5xl', '5xl']}
					>
						Butuh bantuan ?
					</Text>
					<Text
						as="b"
						textAlign={['center', 'center', 'left', 'left']}
						fontSize={['2xl', '2xl', '3xl', '3xl']}
					>
						Lihat dulu video dibawah
					</Text>
					<Box display="flex" alignItems="center" justifyContent="center">
						<Box
							my={12}
							w={['full', '80%']}
							h={['40vh', '40vh', '70vh', '70vh']}
							bg="linear-gradient(180deg, #C8FFE8 0%, #13C1CC 100%)"
							borderRadius="10px"
							position="relative"
							overflow="visible"
						>
							<iframe
								width="560"
								height="315"
								src="https://www.youtube.com/embed/WlWJHdVrLhM"
								title="YouTube video player"
								frameBorder="0"
								allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
								allowFullScreen
								style={{
									position: 'absolute',
									top: '50%',
									left: '50%',
									transform: 'translate(-50%, -50%)',
									width: '90%',
									minHeight: '40vh',
									zIndex: 2,
								}}
							></iframe>
						</Box>
					</Box>
					<Box
						position="relative"
						display="flex"
						justifyContent={[
							'center',
							'center',
							'space-between',
							'space-between',
						]}
						textAlign="center"
						w="full"
						minHeight={['20vh', '20vh', '50vh', '50vh']}
						flexDirection={['column', 'column', 'row', 'row']}
					>
						<Box
							display="flex"
							flexDirection="column"
							justifyContent="center"
							textAlign={['center', 'center', 'left', 'left']}
						>
							<Text as="b" fontSize={['xl', 'xl', '3xl', '3xl']}>
								Buku Manual untuk
							</Text>
							<Text as="b" fontSize={['xl', 'xl', '3xl', '3xl']}>
								membantu pengisian IMONEV
							</Text>
						</Box>
						<Box
							display="flex"
							alignItems="center"
							my={5}
							justifyContent="center"
						>
							<Button
								colorScheme="green"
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
								Lihat Buku Manual
							</Button>
						</Box>
					</Box>
				</Box>
				<Box backgroundColor="green.50" px={[5, 5, 24, 24]}>
					<Divider height="1.5px" bg="gray.500" />
				</Box>
				<Box backgroundColor="green.50" px={24} pt={24}>
					<Box display="flex" flexDirection="row" alignItems="center">
						<Image
							src={LandingIcon.src}
							width="220"
							height="0"
							style={{ height: 'auto' }}
							alt="login_image_1"
						/>
					</Box>
				</Box>
				<Box
					position="relative"
					minHeight="40vh"
					p={[5, 5, 20, 24]}
					pt={6}
					display="grid"
					gridTemplateColumns={{ base: '1fr', md: '33% 33% 33%' }}
					maxW="full"
					backgroundColor="green.50"
				>
					<Box
						display="flex"
						flexDirection="column"
						fontSize={['sm', 'sm', 'md', 'md']}
						pb={3}
					>
						<Text as="b" fontSize="lg">
							Tentang kami
						</Text>
						<Box py={[1, 1, 3, 3]}>
							<Text>
								Direktorat Kurikulum Sarana, Kelembagaan dan Kesiswaan Madrasah
							</Text>
						</Box>
						<Box py={[1, 1, 3, 3]}>
							<Text>
								Gedung kementrian Agama RI Lt. 6, Jalan Lapangan Banteng Barat
								no 3-4 Jakarta
							</Text>
						</Box>
					</Box>
					<Box
						display="flex"
						flexDirection="column"
						fontSize={['sm', 'sm', 'md', 'md']}
						pb={3}
					>
						<Box pb={3}>
							<Text as="b" fontSize="lg">
								Link terkait
							</Text>
						</Box>
						<List spacing={[1, 1, 3, 3]}>
							<ListItem>
								<Link
									href="https://www.kemenag.go.id/"
									target="_blank"
									rel="noopener noreferrer"
								>
									Kementrian Agama RI
								</Link>
							</ListItem>
							<ListItem>
								<Link
									href="https://pendis.kemenag.go.id/"
									target="_blank"
									rel="noopener noreferrer"
								>
									Direktorat KSKK Madrasah
								</Link>
							</ListItem>
							<ListItem>
								<Link
									href="https://erkam.kemenag.go.id/"
									target="_blank"
									rel="noopener noreferrer"
								>
									E-RKAM Madrasah
								</Link>
							</ListItem>
							<ListItem>
								<Link
									href="https://emis.kemenag.go.id/"
									target="_blank"
									rel="noopener noreferrer"
								>
									EMIS
								</Link>
							</ListItem>
						</List>
					</Box>
					<Box
						display="flex"
						flexDirection="column"
						fontSize={['sm', 'sm', 'md', 'md']}
						pb={3}
					>
						<Box pb={3}>
							<Text as="b" fontSize="lg">
								Kontak kami
							</Text>
						</Box>
						<List spacing={[1, 1, 3, 3]}>
							<ListItem>
								<Text>0811-1968-6999 (Whatsapp Only)</Text>
							</ListItem>
							<ListItem>
								<Text>helpdesk.madrasah@kemenag.go.id</Text>
							</ListItem>
						</List>
					</Box>
				</Box>
				<Box backgroundColor="green.50" pt={5} px={[5, 5, 24, 24]}>
					<Divider height="1.5px" bg="gray.500" />
				</Box>
				<Box
					h="10vh"
					p={[5, 5, 24, 24]}
					display="flex"
					justifyContent={[
						'center',
						'center',
						'space-between',
						'space-between',
					]}
					textAlign="center"
					backgroundColor="green.50"
					flexDir={['column', 'column', 'row', 'row']}
				>
					<Text>© Copyright Kementerian Agama RI 2020 - 2024</Text>
					<Box display="flex" justifyContent="center" gap={3}>
						<IconButton
							aria-label="youtube"
							size="md"
							icon={<BsYoutube height={20} width={20} />}
							bg="none"
						/>
						<IconButton
							aria-label="instagram"
							size="md"
							icon={<BsInstagram />}
							bg="none"
						/>
						<IconButton
							aria-label="facebook"
							size="md"
							icon={<BsFacebook />}
							bg="none"
						/>
						<IconButton
							aria-label="whatsapp"
							size="md"
							icon={<BsWhatsapp />}
							bg="none"
						/>
					</Box>
				</Box>
			</Box>

			<Modal
				colorScheme="white"
				size={['xl', 'xl', '3xl', '3xl']}
				isOpen={isOpenModal}
				onClose={onCloseModal}
			>
				<ModalOverlay />
				<ModalContent>
					{isOpenModalInfo ? (
						<>
							<ModalHeader
								flexDir="row"
								w="full"
								display="flex"
								justifyContent="space-between"
								alignItems="center"
							>
								<Text fontSize={[15, 20, 25, 30]}>Pemberitahuan</Text>
								<Box display="flex" gap={3}>
									<Image
										src={KemenagLogo.src}
										w="auto"
										h={[5, 5, 10, 10]}
										alt="kemenag"
									/>
									<Image
										src={MadrasahLogo.src}
										w="auto"
										h={[5, 5, 10, 10]}
										alt="reform"
									/>
									<Image
										src={PMPLogo.src}
										w="auto"
										h={[5, 5, 10, 10]}
										alt="imonev"
									/>
								</Box>
							</ModalHeader>
							<ModalCloseButton onClick={() => onCloseModalInfo} />
							<ModalBody
								pb={6}
								flexDir="column"
								w="full"
								display="flex"
								justifyContent="space-between"
								alignItems="center"
								minH={400}
							>
								<Image
									src={InfoSSOImage.src}
									w="auto"
									h={[145, 200, 200, 250]}
									alt="infosso"
								/>
								<Card
									p={3}
									bg="red.100"
									textAlign="center"
									color="red.700"
									w="full"
								>
									Dalam waktu dekat, akan dilakukan integrasi data dan
									pengaktifan <br />
									Fitur Single Sign On AMAN dan Imonev di Aplikasi PMP.
								</Card>

								<Text textAlign="center" mt={3}>
									Pastikan sudah melakukan Pendaftaran akun pada Aplikasi PMP.
									Klik
									<br />
									link berikut ini{' '}
									<span>
										<a href="https://pmp.kemenag.go.id/">
											(https://pmp.kemenag.go.id/)
										</a>
									</span>
								</Text>
								<Text textAlign="center" mt={3}>
									Terimakasih
								</Text>
							</ModalBody>
						</>
					) : (
						<>
							<ModalHeader
								flexDir="row"
								w="full"
								display="flex"
								justifyContent="space-between"
								alignItems="center"
							>
								<Box
									display="flex"
									flexDir="row"
									justifyContent="space-between"
								>
									<Text fontSize={[15, 20, 25, 30]}>
										Tutorial Video Applikasi AMAN-IMONEV
									</Text>
								</Box>
							</ModalHeader>
							<ModalCloseButton />
							<ModalBody
								flexDir="column"
								w="full"
								display="flex"
								justifyContent="space-between"
								alignItems="center"
								minH={400}
							>
								<iframe
									width="560"
									height="315"
									src="https://www.youtube.com/embed/bZasL2V6Ypw"
									title="YouTube video player"
									frameBorder="0"
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
									allowFullScreen
									style={{
										position: 'absolute',
										top: '50%',
										left: '50%',
										transform: 'translate(-50%, -50%)',
										width: '90%',
										minHeight: '40vh',
										zIndex: 2,
									}}
								></iframe>
							</ModalBody>
						</>
					)}

					<ModalFooter>
						<Box
							display="flex"
							alignItems="center"
							justifyContent="space-evenly"
						>
							{isOpenModalInfo === true && (
								<Button
									colorScheme="green"
									onClick={() => setIsOpenModalInfo(false)}
								>
									<Icon mr={2} as={MdArrowBack} />
									Tutorial Video
								</Button>
							)}
							{isOpenModalInfo === false && (
								<Button onClick={() => setIsOpenModalInfo(true)}>
									Info SSO
									<Icon ml={2} as={MdArrowForward} />
								</Button>
							)}
						</Box>
					</ModalFooter>
				</ModalContent>
			</Modal>
		</>
	);
};

IndexPage.getLayout = (page) => {
	return <AppLayout>{page}</AppLayout>;
};

export default IndexPage;
