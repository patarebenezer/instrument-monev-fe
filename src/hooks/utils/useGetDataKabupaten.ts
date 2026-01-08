import { useQuery } from '@tanstack/react-query';

import { apiAman } from '@/store/api';

const listData = 'list-kabupaten-data';

type Administation = {
	id: number;
	nama_kabupaten: string;
	nama_ibukota: string;
};

export const useGetDataKabupaten = (idProvince: string) => {
	return useQuery([listData], async () => {
		return idProvince === null
			? {
					value: null,
					label: null,
			  }
			: await apiAman
					.get(`/api/provinsi/${idProvince}/kabupaten`, {
						withCredentials: false,
					})
					.then((result) => {
						const { data } = result;

						return data?.data?.map((element: Administation) => {
							return {
								value: element?.id?.toString(),
								label: element?.nama_kabupaten,
							};
						});
					});
	});
};
