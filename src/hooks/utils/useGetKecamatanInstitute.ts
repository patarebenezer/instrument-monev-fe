import { useQuery } from '@tanstack/react-query';
import { useAtom } from 'jotai';

import { kecamatanInstitute } from '@/store/provinsi';

export const currentGetProvince = 'get-current-kabupaten';

export const useGetKecamatanInstitute = () => {
	const [kecamatanInstituteData] = useAtom(kecamatanInstitute);

	return useQuery([currentGetProvince], async () => {
		// 	store.set(kecamatanUser, {
		// 		districtCode: data?.toJSON().kode,
		// 		name: data?.toJSON().nama,
		// 		objectId: data?.toJSON().objectId,
		// 		value: data?.toJSON().objectId,
		// 	});

		// 	return Promise.all([
		// 		setKecamatanInstitute({
		// 			districtCode: data?.toJSON().kode,
		// 			name: data?.toJSON().nama,
		// 			objectId: data?.toJSON().objectId,
		// 			value: data?.toJSON().objectId,
		// 		}),
		// 	]);
		// })

		return kecamatanInstituteData;
	});
};
