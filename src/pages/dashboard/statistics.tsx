import {
	Box,
	Button,
	Flex,
	FormLabel,
	Icon,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalFooter,
	ModalHeader,
	ModalOverlay,
	Select,
	Spinner,
	Tooltip,
	useDisclosure,
} from '@chakra-ui/react';
import { useAtomValue } from 'jotai';
import Cookies from 'js-cookie';
import React, { useEffect, useState } from 'react';
import { AiOutlineFileExcel } from 'react-icons/ai';

import useGetDashboardData from '@/hooks/kuisioner/useGetDashboardData';
import useGetDataTokenUser from '@/hooks/kuisioner/useGetDashboardUserToken';
import useGetCoreInstrument from '@/hooks/newModel/useGetCoreInstrument';
import { useAppToast } from '@/hooks/utils/useAppToast';

import ChartPage from '@/components/dashboard/ChartPage';
import { TittleDashboard } from '@/components/dashboard/DashboardAdmin';
import FilterDataDashboard from '@/components/instrument/FilterDataDashboard';
import AuthAppLayout from '@/components/layouts/auth/AuthAppLayout';

import { apiImonev } from '@/store/api';
import {
	dataDashboardAtom,
	dataUserTokenAtom,
} from '@/store/intrument/dataDashboard';
import { queryParametersFilterDashboard } from '@/store/perjadin/permohonan';

import { NextPageWithLayout } from '@/types/declarations/page';

const StatisticsPage: NextPageWithLayout = () => {
	const [kodeForm, setKodeForm] = useState<string>('');
	const [isFileLoading, setIsFileLoading] = useState<boolean>(false);
	const dataDashboard = useAtomValue(dataDashboardAtom);
	const dataTokenUser = useAtomValue(dataUserTokenAtom);
	const [loadData, setLoadData] = useState(true);

	const { isOpen, onOpen, onClose } = useDisclosure();
	const { data: listInstrumentData, refetch: refetchListCoreInstrument } =
		useGetCoreInstrument();
	const { isLoading: loadingDataInstrument } = useGetDashboardData();
	const { refetch: refetchDataToken, isLoading: loadingDataToken } =
		useGetDataTokenUser();

	const queryParameters = useAtomValue(queryParametersFilterDashboard);

	const { jenisInstrument, regionInstrument, classInstrument } =
		queryParameters;

	useEffect(() => {
		if (!!jenisInstrument || !!regionInstrument || !!classInstrument) {
			refetchDataToken();
		}

		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [queryParameters]);

	useEffect(() => {
		if (!!listInstrumentData && listInstrumentData.length === 0) {
			refetchListCoreInstrument();
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [listInstrumentData]);

	const { errorToast } = useAppToast();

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

	useEffect(() => {
		if (loadingDataInstrument === false && loadingDataToken === false) {
			setTimeout(() => {
				setLoadData(false);
			}, 1000);
		}
		return () => {};
	}, [loadingDataInstrument, loadingDataToken]);

	return (
		<Box maxW="full">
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
				px={['5']}
			>
				<Box
					display="flex"
					flexDir={['column', 'column', 'row', 'row']}
					justifyContent="space-between"
					w="full"
					gap={3}
				>
					<TittleDashboard isBack={true} />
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
			</Box>
			<Box bg="white" mx={2} p="4" borderRadius="md" my="4">
				<FilterDataDashboard />
			</Box>
			<Box my="2" h="full" w="full" rounded="md">
				<Flex
					w="full"
					flexDir="column"
					p={4}
					h="full"
					justifyContent="center"
					alignItems="center"
				>
					{loadData ? (
						<Flex
							align="center"
							justify="center"
							h="100vh"
							position="fixed"
							top={0}
							left={0}
							width="100%"
							backgroundColor="rgba(255, 255, 255, 0.7)"
							zIndex={9999}
						>
							<Box>
								<Spinner m={4} h={16} w={16} />
							</Box>
						</Flex>
					) : (
						<Flex
							bgColor="white"
							w="full"
							h="full"
							p={2}
							justifyContent="flex-start"
							alignItems="center"
							flexDir="column"
							py="20"
						>
							<Box
								bg="white"
								w="full"
								display="flex"
								justifyContent="center"
								h="350"
								shadow="sm"
								bgBlendMode="lighten"
								rounded="md"
							>
								<ChartPage
									isLoading={loadingDataInstrument}
									isInstrument={true}
									data={dataDashboard ?? []}
								/>
							</Box>
							<Box
								bg="white"
								w="full"
								display="flex"
								justifyContent="center"
								h="350"
								shadow="sm"
								rounded="md"
							>
								<ChartPage
									isLoading={loadingDataToken}
									isTokenUser={true}
									dataToken={dataTokenUser ?? []}
								/>
							</Box>
						</Flex>
					)}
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
		</Box>
	);
};

StatisticsPage.getLayout = (page) => {
	return (
		<AuthAppLayout pageTitle="Dashboard" bgColor="GreenPrimary.50">
			{page}
		</AuthAppLayout>
	);
};
export default StatisticsPage;
