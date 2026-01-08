import { useQuery } from '@tanstack/react-query';
import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect } from 'react';

import { CustomSelectOption } from '@/components/ts-form/Select';

import { apiImonev } from '@/store/api';
import { biodataUser } from '@/store/biodata';
import {
	ListOptionAddressProvince,
	listProvinsi,
	provinsiUser,
} from '@/store/provinsi';

const listProvinsiData = 'list-provinsi-data';

type Administation = {
	code: number;
	name: string;
};

export const useGetDataProvinsi = () => {
	const bioInfo = useAtomValue(biodataUser);
	const setProvinceOption = useSetAtom(listProvinsi);
	const setProvinsiUser = useSetAtom(provinsiUser);

	const query = useQuery({
		queryKey: [listProvinsiData],
		// eslint-disable-next-line sonarjs/cognitive-complexity
		queryFn: async (): Promise<CustomSelectOption[] | null> => {
			if (bioInfo?.provinceCode !== null) {
				await apiImonev
					.get(`/api/v1/administation/province/${bioInfo?.provinceCode}`)
					.then((result) => {
						const { data } = result;
						return setProvinsiUser({
							provinceCode: data?.data.code,
							name: data?.data.name,
						});
					});
			}
			try {
				return (
					apiImonev.get(`/api/v1/administation/province`).then((result) => {
						const { data } = result;

						const page1 = data?.data?.map((element: Administation) => {
							return {
								value: element.code,
								label: element.name,
							};
						});

						setProvinceOption(
							(previous: ListOptionAddressProvince[] | null) => {
								if (previous !== null && previous !== undefined) {
									return [...previous, ...page1];
								}
								return page1;
							}
						);
						return data?.data?.map((element: Administation) => {
							return {
								value: element.code,
								label: element.name,
							};
						});
					}) ?? null
				);
			} catch (error) {
				console.error('Error fetching province by id:', error);
				throw error;
			}
		},
	});

	useEffect(() => {
		if (bioInfo?.provinceCode && bioInfo?.provinceCode?.length > 0) {
			// Execute the mutation
			query.refetch();
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [bioInfo?.provinceCode]);

	return { ...query };
};
