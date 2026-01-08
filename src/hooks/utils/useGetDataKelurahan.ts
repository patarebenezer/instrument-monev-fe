import { useQuery } from '@tanstack/react-query';
import { useAtomValue, useSetAtom } from 'jotai';

import { apiAman } from '@/store/api';
import { biodataUser } from '@/store/biodata';
import { kecamatanUser, kelurahanUser } from '@/store/provinsi';

const listKecamatanData = 'list-kelurahan-data';

type Administation = {
	id: number;
	nama_kelurahan: string;
	nama_ibukota: string;
};

export const useGetDataKelurahan = () => {
	const kecamatanInfo = useAtomValue(kecamatanUser);
	const setKelurahan = useSetAtom(kelurahanUser);
	const bioInfo = useAtomValue(biodataUser);

	return useQuery([listKecamatanData], async () => {
		return await apiAman
			.get(
				`/api/kecamatan/${
					bioInfo?.districtCode ?? kecamatanInfo?.districtCode
				}/kelurahan`,
				{
					withCredentials: false,
				}
			)
			.then((result) => {
				const { data } = result;

				const filter = data?.data?.filter((kab: Administation) =>
					kab.id.toString().includes(bioInfo?.villageCode ?? '0')
				);

				setKelurahan({
					villageCode: filter[0]?.id?.toString(),
					name: filter[0]?.nama_kelurahan,
				});

				if (filter.length === 0) {
					apiAman
						.get(
							`/api/kecamatan/${
								bioInfo?.districtCode ?? kecamatanInfo?.districtCode
							}/kelurahan?page=2`,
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
										.includes(bioInfo?.villageCode ?? '')
							);
							setKelurahan({
								villageCode: filter[0]?.id?.toString(),
								name: filter[0]?.nama_kelurahan,
							});

							if (filter.length === 0) {
								apiAman
									.get(
										`/api/kecamatan/${
											bioInfo?.districtCode ?? kecamatanInfo?.districtCode
										}/kelurahan?page=3`,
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
													.includes(bioInfo?.villageCode ?? '')
										);
										setKelurahan({
											villageCode: filter[0]?.id?.toString(),
											name: filter[0]?.nama_kelurahan,
										});
									});
							}
						});
				}

				return data?.data?.map((element: Administation) => {
					return {
						label: element?.nama_kelurahan,
						value: element?.id?.toString(),
					};
				});
			});
	});
};
