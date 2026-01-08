import {
	Box,
	Button,
	Card,
	Flex,
	Icon,
	Link,
	SimpleGrid,
	Text,
} from '@chakra-ui/react';
import NextLink from 'next/link';
import React from 'react';
import { GoLinkExternal } from 'react-icons/go';
import { IoIosEye } from 'react-icons/io';

import BannerComponent from '@/components/badge/BannerComponent';
import TokenInput from '@/components/instrument/TokenInput';

import { dataPropsInstrument2 } from '@/pages/dashboard';

import { Biodata } from '@/types/biodata';
import { LinkSidebars } from '@/types/userManagement';

export const customScrollbarStyles = `
  /* Width and height for the scrollbar thumb */
  ::-webkit-scrollbar {
		margin-top: 2px;
    width: 4px;
    height: 4px;
  }

  /* Background color for the scrollbar track */
  ::-webkit-scrollbar-track {
    background-color: transparent !important;
  }

  /* Custom styles for the scrollbar thumb */
  ::-webkit-scrollbar-thumb {
    background-color: #37A169;
    border-radius: 8px;
  }
`;

type PropsDashBoardUser = {
	bioUser: Biodata | null;
	setShowModalToken: (value: boolean) => void;
	showModalToken: boolean;
	setShowComponent: (value: boolean) => void;
	showComponent: boolean | null;
	data: LinkSidebars[] | null;
};

/**
 * Component dashboard user with button generate token and show list instrument page
 * @returns {*}
 */

const DashboardUser: React.FC<PropsDashBoardUser> = ({
	setShowComponent,
	showComponent,
	data,
}) => {
	const dataLink = data
		?.map((item) => (item.subMenus === undefined ? null : [...item.subMenus]))
		.filter((value) => value !== null) as unknown as dataPropsInstrument2[][];

	return (
		<Flex flexDirection="column" py={['27']} px={['8', '8', '20', '38']}>
			<Flex
				flexDir={['column', 'column', 'row', 'row']}
				justifyContent="space-between"
			>
				<Box
					display="flex"
					flexDir="column"
					gap={3}
					justifyContent={[
						'space-between',
						'space-between',
						'center',
						'center',
					]}
				>
					<Box
						display="flex"
						fontSize={['2xl', '3xl']}
						mb={[3, 3, 0, 0]}
						fontWeight={600}
						lineHeight="36px"
						whiteSpace="pre-wrap"
					>
						Dashboard
					</Box>
				</Box>
				<Box
					display="flex"
					gap={3}
					flexDir={['column', 'column', 'row', 'row']}
				>
					<Button
						bg="GreenPrimary.400"
						size="sm"
						fontSize="sm"
						color="white"
						_hover={{
							bg: 'GreenPrimary.500',
						}}
						leftIcon={
							<Icon
								as={IoIosEye}
								color="white"
								_hover={{
									bg: 'GreenPrimary.500',
								}}
							/>
						}
						onClick={() => {
							setShowComponent(!showComponent);
						}}
					>
						Lihat Semua Instrument
					</Button>
				</Box>
			</Flex>
			{process.env.NEXT_PUBLIC_SSO_CONFIG === 'OFF' && (
				<BannerComponent
					marginY={5}
					statusBanner="warning"
					title="Pengumuman..!"
					description={
						<Text>
							Dalam waktu dekat, akan dilakukan integrasi data dan pengaktifan
							Fitur Single Sign On AMAN dan Imonev di Aplikasi PMP.
							<br />
							Lakukan Pendaftaran Melalui Aplikasi PMP, Pastikan Data Anda Benar
							dan Sesuai
						</Text>
					}
				/>
			)}
			<TokenInput />
			{!!data && data !== null && (
				<Box
					css={customScrollbarStyles}
					display="block"
					pt={10}
					w="full"
					overflowX="auto"
				>
					<SimpleGrid columns={[1, 1, 2, 3]} w="full" spacing={[2, 2, 2, 4]}>
						{dataLink[0].map((item, index) => (
							<Link
								key={index}
								href={item.href + `?type=${item.type}`}
								as={NextLink}
								textDecor="none"
								_hover={{
									textDecor: 'none',
								}}
							>
								<Card
									p={6}
									_hover={{
										cursor: 'pointer',
										bgGradient: 'linear(to-br, GreenPrimary.400, green.500)',
										color: 'white',
									}}
									bgGradient="linear(to-br, GreenPrimary.400, green.200)"
									color="white"
									h="120"
									w="full"
								>
									<Flex
										gap={4}
										alignItems="center"
										justifyContent="flex-start"
										h="full"
									>
										<Icon
											as={GoLinkExternal}
											boxSize={['8', '8', '10', '16']}
											_hover={{
												color: 'white',
											}}
										/>
										<Text
											fontSize={['md', 'md', 'md', 'xl']}
											fontWeight="medium"
											_hover={{
												color: 'white',
											}}
										>
											{item.name}
										</Text>
									</Flex>
								</Card>
							</Link>
						))}
					</SimpleGrid>
				</Box>
			)}
		</Flex>
	);
};

export default DashboardUser;
