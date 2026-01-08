import {
	Box,
	Button,
	Card,
	Flex,
	FormLabel,
	Grid,
	GridItem,
	Icon,
	IconButton,
	Link,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalFooter,
	ModalHeader,
	ModalOverlay,
	Select,
	Spinner,
	Text,
	Tooltip,
	useDisclosure,
} from '@chakra-ui/react';
import Cookies from 'js-cookie';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { AiOutlineFileExcel } from 'react-icons/ai';
import { GoLinkExternal } from 'react-icons/go';
import { MdArrowLeft, MdArrowRight } from 'react-icons/md';

import useGetCoreInstrument from '@/hooks/newModel/useGetCoreInstrument';
import { useAppToast } from '@/hooks/utils/useAppToast';

import { customScrollbarStyles } from '@/components/dashboard/DashboardUser';
import TokenInput from '@/components/instrument/TokenInput';

import { apiImonev } from '@/store/api';

import { dataPropsInstrument2 } from '@/pages/dashboard';

import { Biodata } from '@/types/biodata';
import { LinkSidebars } from '@/types/userManagement';

type PropsDashBoardUser = {
	bioUser: Biodata | null;
	data: LinkSidebars[] | null;
};

export const TittleDashboard = ({ isBack }: { isBack?: boolean }) => {
	const router = useRouter();
	const [isMounted, setIsMounted] = useState(false);

	useEffect(() => {
		setIsMounted(true);
	}, []);

	if (!isMounted) {
		return null;
	}

	return (
		<Box
			display="flex"
			flexDir="row"
			gap={3}
			mb={[3, 3, 0, 0]}
			justifyContent={['center', 'center', 'space-between', 'space-between']}
		>
			{isBack && (
				<Box>
					<IconButton
						variant="ghost"
						colorScheme="black"
						aria-label="Call Sage"
						onClick={() => router.back()}
						fontSize="20px"
						icon={<Icon as={MdArrowLeft} boxSize="12" />}
					/>
				</Box>
			)}
			<Text
				suppressHydrationWarning={true}
				fontSize={['xl', 'xl', '2xl', '2xl']}
				fontWeight={600}
			>
				Dashboard
			</Text>
			<Text
				suppressHydrationWarning={true}
				fontSize={['xl', 'xl', '2xl', '2xl']}
				fontWeight={400}
			>
				Monitoring
			</Text>
		</Box>
	);
};

/**
 * Component dashboard admin with filter data dashboard
 * @returns {*}
 */

const DashboardAdmin: React.FC<PropsDashBoardUser> = ({ data }) => {
	const { isOpen, onOpen, onClose } = useDisclosure();
	const router = useRouter();
	const [isFileLoading, setIsFileLoading] = useState<boolean>(false);

	const { data: listInstrumentData, refetch: refetchListCoreInstrument } =
		useGetCoreInstrument();

	useEffect(() => {
		if (!!listInstrumentData && listInstrumentData.length === 0) {
			refetchListCoreInstrument();
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [listInstrumentData]);

	const { errorToast } = useAppToast();
	const [kodeForm, setKodeForm] = useState<string>('');

	const handleDownloadInstrument = async () => {
		try {
			setIsFileLoading(true);
			const response = await apiImonev.get(
				`/api/v1/report/instrument/${kodeForm}`,
				{
					headers: {
						Authorization: 'Bearer ' + Cookies.get('monev-token'),
					},
					responseType: 'blob', // Indicate the response type is a blob
				}
			);

			const blob = new Blob([response.data], {
				type: 'application/octet-stream',
			});
			const blobURL = URL.createObjectURL(blob);

			const link = document.createElement('a');
			link.href = blobURL;
			link.download = `${kodeForm}-${new Date().toLocaleDateString()}.xlsx`;
			link.click();

			// Cleanup the blob URL to release memory
			URL.revokeObjectURL(blobURL);
		} catch {
			setIsFileLoading(false);
			errorToast({
				title: 'Terjadi kesalahan',
			});
			onClose();
		} finally {
			setIsFileLoading(false);
			onClose();
		}
	};

	const dataLink = data
		?.map((item) => (item.subMenus === undefined ? null : [...item.subMenus]))
		.filter((value) => value !== null) as unknown as dataPropsInstrument2[][];

	return (
		<>
			{isFileLoading && (
				<Flex
					align="center"
					justify="center"
					h="100vh"
					position="fixed"
					top={0}
					left={0}
					width="full"
					backgroundColor="rgba(255, 255, 255, 0.7)"
					zIndex={9999}
				>
					<Box>
						<Spinner m={4} h={16} w={16} />
					</Box>
				</Flex>
			)}
			<Box
				width="full"
				h="fit-content"
				display="flex"
				flexDirection="column"
				py={['27']}
				px={['38']}
			>
				<Box
					display="flex"
					flexDir={['column', 'column', 'row', 'row']}
					justifyContent="space-between"
					gap={3}
				>
					<TittleDashboard />
					<Tooltip label="Download Recapitulation">
						<Button
							bg="GreenPrimary.400"
							size="sm"
							fontSize="sm"
							color="white"
							_hover={{
								color: 'teal.300',
							}}
							onClick={onOpen}
							leftIcon={<Icon as={AiOutlineFileExcel} />}
						>
							Export Excel
						</Button>
					</Tooltip>
				</Box>
				<TokenInput />

				<Box w="full">
					{data && (
						<Box
							css={customScrollbarStyles}
							display="block"
							pt={10}
							w="full"
							overflowX="auto"
						>
							<Grid templateColumns="repeat(3, 1fr)" gap={5}>
								{dataLink[0].map((item, index) => (
									<GridItem key={index} w="full" h="auto">
										<Link
											key={index}
											href={item.href + `?type=${item.type}&title=${item.name}`}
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
													bgGradient:
														'linear(to-br, GreenPrimary.400, green.500)',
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
												>
													<Icon
														as={GoLinkExternal}
														boxSize="16"
														_hover={{
															color: 'white',
														}}
													/>
													<Text
														fontSize="xl"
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
									</GridItem>
								))}
							</Grid>
						</Box>
					)}
				</Box>

				<Flex
					borderRadius="md"
					bg="white"
					my="4"
					w="full"
					justifyContent={[
						'center',
						'center',
						'space-between',
						'space-between',
					]}
					_hover={{
						cursor: 'pointer',
						bgGradient: 'linear(to-br, GreenPrimary.400, green.500)',
						color: 'white',
					}}
				>
					<Button
						size={['sm', 'sm', 'md', 'lg']}
						variant="link"
						fontSize="md"
						color="black"
						textDecor="none"
						_hover={{
							textDecor: 'none',
							color: 'white',
						}}
						py="4"
						w="full"
						onClick={() => router.push('/dashboard/statistics')}
						justifyContent="space-between"
						fontWeight="semibold"
						rightIcon={
							<Icon
								as={MdArrowRight}
								h={['8', '8', '12', '12']}
								w={['8', '8', '12', '12']}
								m="0"
								p="0"
							/>
						}
					>
						Halaman Statistik
					</Button>
				</Flex>
			</Box>
			<Modal colorScheme="white" isOpen={isOpen} onClose={onClose}>
				<ModalOverlay />
				<ModalContent>
					<ModalHeader>Download Rekapitulasi Data</ModalHeader>
					<ModalCloseButton />
					<ModalBody pb={6}>
						Pilih form type instrument untuk di download
						<FormLabel pt={2}>List Tipe Instrument</FormLabel>
						<Select
							placeholder="Pilih Instrument"
							value={kodeForm}
							onChange={(item) => setKodeForm(item.target.value)}
						>
							<>
								{listInstrumentData?.map((item) => (
									<option key={item.id} value={item.kode_kuisioner}>
										{`[${item.kode_kuisioner}]`} {item.name_kuisioner}
									</option>
								))}
							</>
						</Select>
					</ModalBody>

					<ModalFooter
						display="flex"
						flexDir="row"
						justifyContent="space-between"
					>
						<Button w="30%" size="sm" fontSize="sm" onClick={onClose}>
							Cancel
						</Button>
						<Button
							colorScheme="green"
							mr={3}
							w="30%"
							size="sm"
							onClick={handleDownloadInstrument}
						>
							Download
						</Button>
					</ModalFooter>
				</ModalContent>
			</Modal>
		</>
	);
};

export default DashboardAdmin;
