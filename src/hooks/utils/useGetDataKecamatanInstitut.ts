import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';

import { apiAman } from '@/store/api';
import { biodataUser } from '@/store/biodata';

const listKecamatanData = 'list-kecamatan-data-intitute';

export const useGetDataKecamatanInstitute = () => {
	const bioInfo = useAtomValue(biodataUser);

	return useQuery([listKecamatanData], async () => {
		return await apiAman
			.get(`/api/kecamatan/${bioInfo?.institutionRegencyCode ?? 0}/kecamatan`, {
				withCredentials: false,
			})
			.then((result) => {
				const { data } = result;

				return data.data;
			});
	});
};
