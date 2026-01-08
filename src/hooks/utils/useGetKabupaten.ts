import { useQuery } from '@tanstack/react-query';
import { useAtom, useAtomValue } from 'jotai';

import { apiAman } from '@/store/api';
import { kabupatenUser, provinsiUser } from '@/store/provinsi';

export const currentGetProvince = 'get-current-kabupaten';

export const useGetKabupaten = () => {
	const provinceUser = useAtomValue(provinsiUser);
	const [kabupatenUserData, setKabupatenUserData] = useAtom(kabupatenUser);

	return useQuery({
		queryKey: [currentGetProvince],
		queryFn: async () => {
			return await apiAman
				.get(
					`/api/provinsi/${provinceUser?.provinceCode}/kabupaten/${kabupatenUserData?.regencyCode}`,
					{
						withCredentials: false,
					}
				)
				.then((result) => {
					const { data } = result;
					setKabupatenUserData({
						name: data?.nama_kabupaten,
						regencyCode: data?.id?.toString(),
					});
					return true;
				});
		},
	});
};
