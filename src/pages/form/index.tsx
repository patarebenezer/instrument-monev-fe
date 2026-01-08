import {
	Box,
	Button,
	Flex,
	Icon,
	IconButton,
	SimpleGrid,
	Spinner,
	Text,
	useDisclosure,
} from '@chakra-ui/react';
import { useAtomValue } from 'jotai';
import Cookies from 'js-cookie';
import { NextPageContext } from 'next';
import React, { useEffect, useRef, useState } from 'react';
import { BiAddToQueue } from 'react-icons/bi';
import { IoAdd } from 'react-icons/io5';

import { filterAndSort, SortConfig } from '@/lib/filterAndSort';
import { useUserBiodata } from '@/hooks/biodata/useUserBiodata';
import useGetNewFormModel from '@/hooks/newModel/useGetNewFormModel';
import { useGetDataKecamatan } from '@/hooks/utils/useGetDataKecamatan';
import { useGetDataProvinsi } from '@/hooks/utils/useGetDataProvinsi';
import { useGetKabupaten } from '@/hooks/utils/useGetKabupaten';

import CardManagementInstrument from '@/components/instrument/CardManagementInstrument';
import DrawerCreateForm from '@/components/instrument/DrawerCreateForm';
import FilterInstrument from '@/components/instrument/FilterInstrument';
import AuthAppLayout from '@/components/layouts/auth/AuthAppLayout';

import { apiImonev } from '@/store/api';
import { biodataUser } from '@/store/biodata';

import { AdminProps } from '@/pages/token';

import { FormAutomation } from '@/types/instrument';

/**
 * Management Form/Instrument
 *
 * @param {AdminProps} { data, listFormManagement }
 * @return {*}
 */

const FormIndex = ({
	listFormManagement,
	typeInstrument,
	listLembaga,
	listFormKodeLembaga,
}: AdminProps) => {
	const drawerCreateInitial = useRef(null);
	const { isOpen, onOpen, onClose } = useDisclosure();
	const value = useAtomValue(biodataUser);
	const [searchTerm, setSearchTerm] = useState<string>('');

	const userData = useUserBiodata();
	const { data: listModelNewForm, isLoading, refetch } = useGetNewFormModel();

	const handleRefreshData = () => {
		refetch();
	};

	const { isLoading: loadProvinsi } = useGetDataProvinsi();
	const { isLoading: loadKabupaten } = useGetKabupaten();
	const { isLoading: loadKecamatan } = useGetDataKecamatan();

	useEffect(() => {
		if (!value || !loadProvinsi || !loadKabupaten || !loadKecamatan) {
			userData;
			return;
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [loadProvinsi, loadKabupaten, loadKecamatan]);

	const filterProperties: 'name_form'[] = ['name_form'];

	const sortConfig: SortConfig<FormAutomation> = {
		key: 'created_at',
		direction: 'desc',
	};

	const dataFilterAndSort = filterAndSort(
		listModelNewForm ?? listFormManagement ?? [],
		searchTerm,
		filterProperties,
		sortConfig
	);

	return (
		<AuthAppLayout pageTitle="Form Automate" bgColor="GreenPrimary.50">
			<Box w="100%" p={6}>
				{value ? (
					<>
						<Flex
							alignItems="center"
							justifyContent="space-between"
							mb="8"
							w="full"
							gap={2}
							flexDirection={['column', 'column', 'row', 'row']}
						>
							<Text fontSize={['xl', '3xl']} fontWeight={600} lineHeight="36px">
								Instrument Management
							</Text>
							<Button
								size="sm"
								fontSize="sm"
								colorScheme="green"
								color="white"
								type="submit"
								leftIcon={<Icon as={IoAdd} color="white" />}
								onClick={() => {
									onOpen();
								}}
							>
								Buat Instrument Baru
							</Button>
						</Flex>
						<Box bg="white" p="4" borderRadius="md" mb="8">
							<FilterInstrument
								isToken={true}
								setSearchTerm={setSearchTerm}
								isDetail={false}
							/>
						</Box>
						{dataFilterAndSort.length === 0 ? (
							<Box bg="white" p="4" borderRadius="md" mb="8">
								<Box w="full" minH="36">
									<Flex
										justifyContent="center"
										flexDir="column"
										alignItems="center"
										py={['10', '16', '28', '28']}
									>
										<IconButton
											aria-label="empty-row"
											minH="32"
											minW="32"
											onClick={() => onOpen()}
											size="lg"
											icon={<Icon as={BiAddToQueue} boxSize="20" m={2} />}
											bg="transparent"
											color="green.400"
											_hover={{
												bg: 'GreenPrimary.100',
											}}
										/>
										<Text
											fontWeight="bold"
											fontSize={['xl', 'xl', '2xl', '2xl']}
											py={5}
											color="green.400"
										>
											Tambah Instrument
										</Text>
									</Flex>
								</Box>
							</Box>
						) : (
							<>
								{isLoading ? (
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
									<SimpleGrid
										columns={[1, 1, 2, 2]}
										spacing={8}
										minH="fit-content"
										w="full"
									>
										<CardManagementInstrument
											refresh={handleRefreshData}
											data={dataFilterAndSort ?? []}
										/>
									</SimpleGrid>
								)}
							</>
						)}
					</>
				) : (
					<Flex flexDir="row" alignItems="center">
						<Text fontSize="3xl" fontWeight={600} lineHeight="36px">
							Instrument Management
						</Text>
						<Spinner mx={5} />
					</Flex>
				)}
			</Box>
			<DrawerCreateForm
				ref={drawerCreateInitial}
				typeInstrument={typeInstrument}
				listLembaga={listLembaga}
				listFormKodeLembaga={listFormKodeLembaga}
				refresh={handleRefreshData}
				onClose={onClose}
				isOpen={isOpen}
			/>
		</AuthAppLayout>
	);
};

FormIndex.getInitialProps = async (_contex: NextPageContext) => {
	let listFormManagement;
	let typeInstrument;
	let listLembaga;
	let listFormKodeLembaga;

	try {
		await apiImonev
			.get('/api/v1/form-management/form-lembaga')
			.then((response) => {
				listFormKodeLembaga = response.data?.data;

				return response.data?.data;
			});
		await apiImonev.get('/api/v1/form-management/type').then((response) => {
			typeInstrument = response.data?.data;

			return response.data?.data;
		});
		await apiImonev.get('/api/v1/form-management/lembaga').then((response) => {
			listLembaga = response.data?.data;

			return response.data?.data;
		});
		await apiImonev
			.get('/api/v1/form-management', {
				headers: {
					Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
				},
			})
			.then((response) => {
				listFormManagement = response.data?.data;

				return response.data?.data;
			});
	} catch {
		typeInstrument = undefined;
		listFormManagement = undefined;
		listLembaga = undefined;
		listFormKodeLembaga = undefined;
	}

	return {
		listFormManagement,
		typeInstrument,
		listLembaga,
		listFormKodeLembaga,
	};
};

export default FormIndex;
