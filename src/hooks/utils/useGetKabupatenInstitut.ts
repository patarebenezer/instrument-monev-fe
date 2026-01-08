import { useQuery } from '@tanstack/react-query';
import { useAtom } from 'jotai';

import { kabupatenInstitute } from '@/store/provinsi';

export const currentGetProvince = 'get-current-kabupaten-institute';

export const useGetKabupatenInstitute = () => {
	const [kabupatenInsituteData] = useAtom(kabupatenInstitute);

	return useQuery([currentGetProvince], async () => {
		// store.set(kabupatenInstitute, {
		// 	regencyCode: data?.toJSON().kode,
		// 	name: data?.toJSON().nama,
		// 	objectId: data?.toJSON().objectId,
		// 	province: {
		// 		provinceCode: consumDataProvinsi?.provinceCode ?? '',
		// 		name: consumDataProvinsi?.name ?? '',
		// 		objectId: data?.toJSON().provinsi,
		// 	},
		// });
		// return Promise.all([
		// 	setKabupatenInstitute({
		// 		regencyCode: data?.toJSON().kode,
		// 		name: data?.toJSON()?.nama,
		// 		objectId: data?.toJSON().objectId,
		// 		province: {
		// 			provinceCode: consumDataProvinsi?.provinceCode ?? '',
		// 			name: consumDataProvinsi?.name ?? '',
		// 			objectId: data?.toJSON().objectId,
		// 		},
		// 	}),
		// ]);
		return kabupatenInsituteData;
	});
};
