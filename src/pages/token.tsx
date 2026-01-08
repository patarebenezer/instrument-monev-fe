/* eslint-disable unicorn/consistent-function-scoping */
import { Box, Button, Flex, Icon, SimpleGrid, Text } from '@chakra-ui/react';
import { useQueryClient } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';
import { NextPageContext } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { IoAdd } from 'react-icons/io5';

import { filterAndSort, SortConfig } from '@/lib/filterAndSort';
import { useGenerateToken } from '@/hooks/kuisioner/useGenerateToken';
import useGetListToken from '@/hooks/kuisioner/useGetListToken';
import useGetCoreInstrument from '@/hooks/newModel/useGetCoreInstrument';

import FilterInstrument from '@/components/instrument/FilterInstrument';
import ModalToken from '@/components/instrument/ModalToken';
import TableTokenInstrument from '@/components/instrument/TableTokenInstrument';
import AuthAppLayout from '@/components/layouts/auth/AuthAppLayout';

import { apiImonev } from '@/store/api';
import { coreListInstrument } from '@/store/intrument/form';

import { NewInstrumentInfo } from '@/types/instrument';

export type dataListTokenInstrument = {
	id: string;
	token: string;
	kode_kuisioner: string;
	created_by: string;
	created_at: string;
};

export interface AdminProps {
	data: {
		id: string;
		fullName: string;
		email: string;
		nik: string;
		role: number;
		createdAt: string;
		accessToken: string;
	};
	listInstrument?: dataListTokenInstrument[];
	listFormManagement?: NewInstrumentInfo[];
	typeInstrument?: { form_type: string }[];
	listLembaga?: { lembaga: string }[];
	listFormKodeLembaga?: { form_kode_lembaga: string }[];
}

export type OptionType = {
	label?: string;
	value?: string | number;
};

/**
 * List title and code instruemnt
 * @param {string} label
 * @param {string} value
 *
 */

/**
 * Generate and view table token
 * @author Adi Nugraha
 *
 * @param {AdminProps} object
 *
 */

function TokenPage({ data, listInstrument }: Readonly<AdminProps>) {
	const router = useRouter();
	const [addToken, setAddToken] = useState<boolean>(false);
	const [showInfo, setShowInfo] = useState<boolean>(false);
	const [kodeForm, setKodeForm] = useState<string>('');
	const { refetch } = useGetCoreInstrument();

	const [optionListInstrument, _setOptionListInstrument] =
		useAtom(coreListInstrument);

	useEffect(() => {
		if (data && optionListInstrument.length === 0) {
			refetch();
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [data, optionListInstrument]);

	const [searchTerm, setSearchTerm] = useState<string>('');

	const filterProperties: ('kode_kuisioner' | 'token')[] = [
		'kode_kuisioner',
		'token',
	];

	const sortConfig: SortConfig<dataListTokenInstrument> = {
		key: 'created_at',
		direction: 'desc',
	};

	const dataFilterAndSort = filterAndSort(
		listInstrument ?? [],
		searchTerm,
		filterProperties,
		sortConfig
	);

	const { isLoading: loadingListToken } = useGetListToken();

	const { mutate: tokenValue } = useGenerateToken();

	const queryClient = useQueryClient();

	useEffect(() => {
		if (data?.id?.length === 0) {
			Cookies.remove('type');
			router.push('/dashboard');
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const stringGen = (lenght: number) => {
		let text = '';

		const charset = 'abcdefghijklmnopqrstuvwxyz0123456789';

		for (let index = 0; index < lenght; index++) {
			text += charset.charAt(Math.floor(Math.random() * charset.length));
		}

		return text.toUpperCase();
	};

	const handleAddToken = () => {
		tokenValue(
			{
				id: stringGen(10),
				kode_kuisioner: kodeForm,
			},
			{
				onSuccess: () => {
					queryClient.invalidateQueries({
						queryKey: ['list-token-instrument'],
					});
					return setAddToken(false);
				},
			}
		);
	};

	return (
		<AuthAppLayout pageTitle="Token Intrument" bgColor="GreenPrimary.50">
			<Box w="100%" p={6}>
				<Flex
					alignItems="center"
					justifyContent="space-between"
					mb="8"
					gap={2}
					flexDirection={['column', 'column', 'row', 'row']}
				>
					<Text fontSize={['xl', '3xl']} fontWeight={600} lineHeight="36px">
						Token Instrument
					</Text>
					{data.role === 1 && (
						<Button
							size="sm"
							fontSize="sm"
							colorScheme="green"
							color="white"
							type="submit"
							leftIcon={<Icon as={IoAdd} color="white" />}
							onClick={() => setAddToken(true)}
						>
							Tambah Token Baru
						</Button>
					)}
				</Flex>
				<Box bg="white" p="4" borderRadius="md" mb="8">
					<FilterInstrument
						isToken={true}
						setSearchTerm={setSearchTerm}
						isDetail={false}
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
					<TableTokenInstrument
						listToken={dataFilterAndSort}
						loading={loadingListToken}
					/>
				</SimpleGrid>
			</Box>
			<ModalToken
				addToken={addToken}
				showInfo={showInfo}
				setAddToken={setAddToken}
				setShowInfo={setShowInfo}
				kodeForm={kodeForm}
				setKodeForm={setKodeForm}
				handleAddToken={handleAddToken}
			/>
		</AuthAppLayout>
	);
}

TokenPage.getInitialProps = async (_context: NextPageContext) => {
	let data;
	let listInstrument;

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
			.get('/api/v1/form-token/admin', {
				headers: {
					Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
				},
			})
			.then((response) => {
				listInstrument = response.data?.data;
				return response.data?.data;
			});
	} catch {
		data = [];
		listInstrument = [];
	}

	return {
		data,
		listInstrument,
	};
};

export default TokenPage;
