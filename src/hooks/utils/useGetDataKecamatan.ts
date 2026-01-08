import { useQuery } from '@tanstack/react-query';
import { useAtomValue, useSetAtom } from 'jotai';

import { apiAman } from '@/store/api';
import { biodataUser } from '@/store/biodata';
import { kabupatenUser, kecamatanUser } from '@/store/provinsi';

const query = 'list-kecamatan-data';

type Administation = {
	id: number;
	nama_kecamatan: string;
	nama_ibukota: string;
};

export const useGetDataKecamatan = () => {
	const kabupatenInfo = useAtomValue(kabupatenUser);
	const setKecamatan = useSetAtom(kecamatanUser);
	const bioInfo = useAtomValue(biodataUser);

	return useQuery({
		queryKey: [query],
		queryFn: async () => {
			return await apiAman
				.get(
					`/api/kabupaten/${
						bioInfo?.regencyCode ?? kabupatenInfo?.regencyCode
					}/kecamatan`,
					{
						withCredentials: false,
					}
				)
				.then((result) => {
					const { data } = result;
					const filter = data?.data?.filter(
						(checkUserKabupaten: Administation) =>
							checkUserKabupaten.id
								.toString()
								.includes(bioInfo?.districtCode ?? '')
					);
					setKecamatan({
						districtCode: filter[0]?.id?.toString(),
						name: filter[0]?.nama_kecamatan,
					});

					if (filter.length === 0) {
						apiAman
							.get(
								`/api/kabupaten/${
									bioInfo?.regencyCode ?? kabupatenInfo?.regencyCode
								}/kecamatan?page=2`,
								{
									withCredentials: false,
								}
							)
							.then((result) => {
								const { data } = result;
								const filter = data?.data?.filter(
									(checkUserKabupaten: Administation) =>
										checkUserKabupaten.id
											.toString()
											.includes(bioInfo?.districtCode ?? '')
								);
								return setKecamatan({
									districtCode: filter[0]?.id?.toString(),
									name: filter[0]?.nama_kecamatan,
								});
							});
					}
					return true;
				});
		},
	});
};
