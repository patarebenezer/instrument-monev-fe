import { Box, Button, Flex, Icon, Show, Text } from '@chakra-ui/react';
import Head from 'next/head';
import Image from 'next/image';
import { useRouter } from 'next/router';
import * as React from 'react';
import { IoChevronBackCircleSharp } from 'react-icons/io5';

import ImonevLogo from '~/images/logo-imonev.svg';
import BgLogin from '~/images/mask-side.svg';
export interface AppLayoutProps {
	children: React.ReactNode;
	pageTitle?: string;
	overridePageTitle?: boolean;
}

const UnauthedAppLayout: React.FC<AppLayoutProps> = ({
	children,
	pageTitle = 'Instrument Monitoring',
	overridePageTitle,
}) => {
	const pageTitleFormatted = overridePageTitle
		? pageTitle
		: `IMONEV | ${pageTitle}`;

	const router = useRouter();

	return (
		<>
			<Head>
				<title>{pageTitleFormatted}</title>
			</Head>
			<Box as="main" w="full" minH="100vh">
				<Box
					position="relative"
					h={
						pageTitle === 'Register'
							? ['130vh', '130vh', '100vh', '100vh']
							: '100vh'
					}
					display="flex"
					flexDir="row"
					overflowY="scroll"
					maxW="full"
					m="auto"
				>
					{/* Box Kiri */}
					<Show above="md">
						<Box
							w="full"
							h="100vh"
							maxW="480px"
							display="flex"
							flexDirection="column"
							justifyContent="flex-start"
							p={12}
							backgroundImage="linear-gradient(176.14deg, #E2FFE5 100%, #FBFEFC 96.84%)"
							position="relative"
							overflowY="hidden"
							style={{
								minHeight: 'calc(100% - 0%)',
							}}
						>
							<Image
								src={BgLogin.src}
								fill
								alt="imgbgasdfwe"
								style={{
									position: 'absolute',
									minWidth: '480px',
									objectFit: 'cover',
									bottom: 0,
								}}
							/>
							<Box pt={6} pr={12}>
								<Image
									src={ImonevLogo.src}
									width={180}
									height={40}
									alt="imonevLogo"
								/>
								<Text color="gray.800">Instrumen Monitoring & Evaluasi</Text>
								<Box pt={25}>
									<Text fontSize="2xl" as="b" color="gray.800">
										Pelaporan Instrumen PMU MEQR
									</Text>
								</Box>
							</Box>
							<Box bottom={0} position="absolute">
								<Text fontSize="md" color="gray.600" pb={5}>
									© Kementerian Agama Republik Indonesia
								</Text>
							</Box>
						</Box>
					</Show>
					{pageTitle === 'Register' ? (
						<Flex
							flexDirection="column"
							alignItems="center"
							justifyContent="center"
							overflowY="scroll"
							h={['130vh', '130vh', '120vh', '100vh']}
							position="relative"
							top={0}
							px={[8, 8, 16, 16]}
							py={16}
						>
							<Flex pt={[10, 10, 220, 220]} textAlign="left" w="full" ml="-14">
								<Button
									bg="transparent"
									leftIcon={<Icon as={IoChevronBackCircleSharp} />}
									onClick={() => router.back()}
								>
									Kembali
								</Button>
							</Flex>
							<Box display="flex" flexDirection="column" pb={10}>
								<Text fontSize="6xl">Buat Akun</Text>
								<Text color="gray.600" fontSize="xl">
									Aplikasi Pengisian Instrumen PMU MEQR Dinas Kementerian Agama
									Republik Indonesia
								</Text>
							</Box>
							<Box w="full">{children}</Box>
						</Flex>
					) : // eslint-disable-next-line unicorn/no-nested-ternary
					pageTitle === 'Login' ? (
						<Flex
							flexDirection="column"
							alignItems="center"
							maxH="100vh"
							w="full"
							justifyContent="center"
							overflowY="scroll"
							px={[8, 8, 16, 16]}
							py={16}
						>
							<Box>
								<Box display="flex" flexDirection="column" pb={20}>
									<Text fontSize="6xl">Masuk</Text>
									<Text color="gray.600" fontSize="xl">
										Aplikasi Pengisian Instrumen PMU MEQR Dinas Kementerian
										Agama Republik Indonesia
									</Text>
								</Box>
							</Box>
							<Box w="full">{children}</Box>
						</Flex>
					) : (
						<Flex
							flexDirection="column"
							alignItems="center"
							maxH="100vh"
							w="full"
							justifyContent="center"
							overflowY="scroll"
							px={[8, 8, 16, 16]}
							py={16}
						>
							<Box w="full">{children}</Box>
						</Flex>
					)}
				</Box>
			</Box>
		</>
	);
};

export default UnauthedAppLayout;
