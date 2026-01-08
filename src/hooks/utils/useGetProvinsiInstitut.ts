import { useQuery } from '@tanstack/react-query';
import { useAtom } from 'jotai';

import { provinsiInstitution } from '@/store/provinsi';

export const currentGetProvince = 'get-current-province-institute';

export const useGetProvinsiInstitute = () => {
	const [provinsiInstituteData] = useAtom(provinsiInstitution);

	return useQuery(
		[currentGetProvince],
		async function getProvinceInstituteData() {
			// 	store.set(provinsiInstitution, {
			// 		provinceCode: data?.toJSON().kode,
			// 		name: data?.toJSON().nama,
			// 		objectId: data?.toJSON().objectId,
			// 	});

			// 	return Promise.all([
			// 		setProvinsiUser({
			// 			provinceCode: data?.toJSON().kode,
			// 			name: data?.toJSON().nama,
			// 			objectId: data?.toJSON().objectId,
			// 		}),
			// 	]);
			// })
			return provinsiInstituteData;
		}
	);
};
