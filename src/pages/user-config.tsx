import { Box, Flex, SimpleGrid, Text } from '@chakra-ui/react';
import Cookies from 'js-cookie';
import { NextPageContext } from 'next';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useState } from 'react';

import { filterAndSort, SortConfig } from '@/lib/filterAndSort';

import FilterInstrument from '@/components/instrument/FilterInstrument';
import TableUserManagement from '@/components/instrument/TableUserManagement';
import AuthAppLayout from '@/components/layouts/auth/AuthAppLayout';

import { apiImonev } from '@/store/api';

import { ListDataUserManagement } from '@/types/userManagement';

export type dataListTokenInstrument = {
	id: string;
	token: string;
	kode_kuisioner: string;
	created_by: string;
	created_at: string;
};

interface AdminProps {
	data: {
		id: string;
		fullName: string;
		email: string;
		nik: string;
		role: number;
		createdAt: string;
		accessToken: string;
	};
	listData: ListDataUserManagement[];
	totalUser: number;
}

export type OptionType = {
	label?: string;
	value?: string;
};

/**
 * ## Generate and view table token
 * @author Adi Nugraha
 *
 * @abstract
 * To manage user data, current capability is inject token, change account to admin-monev/super-admin, see detail biodata and reset nik from user selected
 *
 * @param {AdminProps} { data, listData, totalUser }
 * @return {*}
 *
 */
function UserConfigPage({ data, listData, totalUser }: Readonly<AdminProps>) {
	const router = useRouter();
	const [page, setPage] = useState<number>(1);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [dataTable, setDataTable] =
		useState<ListDataUserManagement[]>(listData);
	const [searchTerm, setSearchTerm] = useState<string>('');

	const handlePage = useCallback(() => {
		setPage(page + 1);

		return apiImonev
			.get(`/api/v1/user-config?page=${page + 1}`, {
				headers: {
					Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
				},
			})
			.then((response) => {
				const result = response.data?.data as ListDataUserManagement[];
				if (result.length === 0) {
					return;
				} else {
					setDataTable([...dataTable, ...result]);
				}
				return response.data?.data;
			});
	}, [dataTable, page]);

	useEffect(() => {
		if (searchTerm.length > 0) {
			setIsLoading(true);

			setTimeout(() => {
				apiImonev
					.get(`/api/v1/user-config?name=${searchTerm}`, {
						headers: {
							Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
						},
					})
					.then((response) => {
						const result = response.data?.data;
						if (result.length === 0) {
							return;
						} else {
							setDataTable(result);
						}
						return response.data?.data;
					});
			}, 500);
			setIsLoading(false);
		} else {
			setIsLoading(false);
			setDataTable(listData);
		}

		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isLoading, searchTerm]);

	const sortConfig: SortConfig<ListDataUserManagement> = {
		key: 'created_at',
		direction: 'desc',
	};

	useEffect(() => {
		if (data?.id?.length === 0) {
			Cookies.remove('type');
			router.push('/dashboard');
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const filterProperties: ('full_name' | 'nik' | 'email')[] = [
		'full_name',
		'nik',
		'email',
	];

	const dataFilterAndSort = filterAndSort(
		dataTable,
		searchTerm,
		filterProperties,
		sortConfig
	);

	return (
		<AuthAppLayout pageTitle="Token Intrument" bgColor="GreenPrimary.50">
			<Box w="100%" p={6} m={0}>
				<Flex
					alignItems="center"
					justifyContent="space-between"
					mb="8"
					flexDirection={{ md: 'row', sm: 'column' }}
				>
					<Text fontSize={['xl', '3xl']} fontWeight={600} lineHeight="36px">
						User Management
					</Text>
				</Flex>
				<Box
					display="flex"
					justifyContent="space-between"
					bg="white"
					p="4"
					borderRadius="md"
					mb="8"
				>
					<FilterInstrument
						isUserConfig={true}
						setSearchTerm={setSearchTerm}
						isDetail={false}
						currentTotalData={dataFilterAndSort.length}
						totalData={totalUser}
						handleAddMoreData={handlePage}
					/>
				</Box>

				<SimpleGrid
					p={4}
					bg="white"
					overflowX="scroll"
					columns={1}
					spacing={8}
					w="full"
				>
					<TableUserManagement
						isAdmin={data}
						listData={dataFilterAndSort}
						loading={isLoading}
						totalData={totalUser}
					/>
				</SimpleGrid>
			</Box>
		</AuthAppLayout>
	);
}

UserConfigPage.getInitialProps = async (_context: NextPageContext) => {
	let data;
	let listData;
	let totalUser;
	try {
		await apiImonev
			.get('/api/v1/verify/admin-monev', {
				headers: {
					Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
				},
			})
			.then((response) => {
				data = { ...response.data?.data[0] };
				return response.data?.data;
			});

		await apiImonev
			.get('/api/v1/user-config', {
				headers: {
					Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
				},
			})
			.then((response) => {
				listData = response.data?.data;
				return response.data?.data;
			});

		await apiImonev.get('/api/v1/user-count').then((response) => {
			totalUser = Number.parseInt(response.data?.data);
			return response.data?.data;
		});
	} catch {
		data = [];
		listData = [];
		totalUser = 0;
	}

	return {
		data,
		listData,
		totalUser,
	};
};

export default UserConfigPage;
