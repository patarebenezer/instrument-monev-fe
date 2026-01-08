import { Box, SimpleGrid } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

import { filterAndSort, SortConfig } from '@/lib/filterAndSort';
import { useInjectToken } from '@/hooks/kuisioner/useInjectToken';

import InstrumentCard from '@/components/instrument/InstrumentCard';
import WrapperInstrument from '@/components/instrument/InstrumentWrappert';
import AuthAppLayout from '@/components/layouts/auth/AuthAppLayout';

import { apiImonev } from '@/store/api';
import {
	isHaveDataAtom,
	isInjectToken,
} from '@/store/intrument/newModelInstrument';

import { CoreListInstrument, ItemInstrument } from '@/types/instrument';

function Instrument() {
	const router = useRouter();
	const { mutate: injectToken } = useInjectToken();
	const [injectPublic, setInjectTokenPublic] = useAtom(isInjectToken);
	const [data, setData] = useState<ItemInstrument[]>();
	const [isHaveData, setIfHaveData] = useAtom(isHaveDataAtom);

	useEffect(() => {
		if (!!router.query?.type && router.query?.type?.toString().length > 0) {
			apiImonev
				.get('/api/v1/server/instrument?form=' + router.query?.type, {
					headers: {
						Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
					},
				})

				.then((response) => {
					const result = response.data.data as ItemInstrument[];
					setData(result);
					if (result.length > 0) {
						setIfHaveData(true);
					} else {
						setIfHaveData(false);
					}
					return response.data.data;
				});
		}

		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [router.query?.type]);

	const [searchTerm, setSearchTerm] = useState<string>('');

	const filterProperties: ('name_kuisioner' | 'kode_kuisioner')[] = [
		'name_kuisioner',
		'kode_kuisioner',
	];

	const sortConfig: SortConfig<ItemInstrument> = {
		key: 'created_at',
		direction: 'desc',
	};

	const dataFilterAndSort = filterAndSort(
		data ?? [],
		searchTerm,
		filterProperties,
		sortConfig
	);

	useEffect(
		() => {
			if (injectPublic === null) {
				apiImonev
					.get('/api/v1/form-management/public-form')
					.then((response) => {
						const result = response.data?.data as CoreListInstrument[];

						if (result.length > 0) {
							for (const element of result) {
								injectToken(
									{
										user_id: Cookies.get('user-id')?.toString() ?? '',
										kode_kuisioner: element.kode_kuisioner,
									},
									{
										onSuccess: () => {
											setInjectTokenPublic(true);
										},
									}
								);
							}
						}
						return true;
					});
			}
			return () => {};
		},

		// eslint-disable-next-line react-hooks/exhaustive-deps
		[]
	);

	return (
		<AuthAppLayout pageTitle="Monitoring Intrument" bgColor="GreenPrimary.50">
			<WrapperInstrument
				setSearchTerm={setSearchTerm}
				data={dataFilterAndSort}
				isHaveForm={isHaveData}
			>
				<SimpleGrid columns={[1, 1, 1, 2, 3]} spacing={4}>
					{dataFilterAndSort?.map((component) => {
						return (
							<Box key={component.id}>
								<InstrumentCard
									type={component.type_kuisioner
										.toLowerCase()
										.replaceAll(' ', '_')}
									fromPath={router.query?.type}
									name={router.query?.title}
									keyParameters={component.detail_reference?.filter(
										(item) => item.isKey === true
									)}
									instrument={component.kode_kuisioner}
									title={component.name_kuisioner}
									reference={component.detail_reference}
									formId={component.id_jotform}
									key={component.id_jotform}
									isNeedToken={true}
									kodeFormLembaga={component.form_kode_lembaga}
									dataToken={component.token}
								/>
							</Box>
						);
					})}
				</SimpleGrid>
			</WrapperInstrument>
		</AuthAppLayout>
	);
}

export default Instrument;
