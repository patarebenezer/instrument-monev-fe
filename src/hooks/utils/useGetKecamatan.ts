import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';

import { apiAman } from '@/store/api';
import { biodataUser } from '@/store/biodata';

export const currentGetProvince = 'get-current-kabupaten';

type DistrictValue = {
	id: number;
	nama_provinsi: string;
	nama_ibukota: string;
};

type DistricInfo = {
	data: DistrictValue[];
};

export const useGetKecamatan = () => {
	const bioInfo = useAtomValue(biodataUser);

	return useQuery(
		[currentGetProvince],
		async (): Promise<DistricInfo | unknown> => {
			return await apiAman
				.get(`/api/provinsi/${bioInfo?.provinceCode}/kabupaten`)
				.then((result) => {
					const { data: query } = result;
					return {
						value: query?.nama_provinsi ?? '',
						label: query?.nama_provinsi ?? '',
					};
				});
		}
	);
};
