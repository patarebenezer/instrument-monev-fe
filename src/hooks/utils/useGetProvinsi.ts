import { useQuery } from '@tanstack/react-query';
import { useAtom, useAtomValue } from 'jotai';

import { apiAman } from '@/store/api';
import { biodataUser } from '@/store/biodata';
import { provinsiUser } from '@/store/provinsi';

import { store } from '@/pages/_app';

export const currentGetProvince = 'get-current-province';

type ProvinceInfo = {
	id: number;
	nama_provinsi: string;
	nama_ibukota: string;
};

export const useGetProvinsi = () => {
	const [, setProvinsiUser] = useAtom(provinsiUser);
	const bioInfo = useAtomValue(biodataUser);

	return useQuery(
		[currentGetProvince],
		async (): Promise<ProvinceInfo | unknown> => {
			return await apiAman
				.get(`/api/provinsi/${bioInfo?.provinceCode}`)
				.then((result) => {
					const { data: query } = result;
					store.set(provinsiUser, {
						provinceCode: query?.id.toString(),
						name: query?.nama_provinsi,
					});
					setProvinsiUser({
						provinceCode: query?.id.toString(),
						name: query?.nama_provinsi,
					});
					return {
						value: query?.nama_provinsi,
						label: query?.nama_provinsi,
					};
				});
		}
	);
};
