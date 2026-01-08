import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';

import { apiAman } from '@/store/api';
import { biodataUser } from '@/store/biodata';

const listKabupatenData = 'list-kabupaten-institution-data';

export const useGetDataKabupatenInstitute = () => {
	const bioInfo = useAtomValue(biodataUser);

	return useQuery([listKabupatenData], async () => {
		return await apiAman
			.get(`/api/provinsi/${bioInfo?.institutionRegencyCode ?? 0}/kabupaten`, {
				withCredentials: false,
			})
			.then((result) => {
				const { data } = result;

				return data.data;
			});
	});
};
