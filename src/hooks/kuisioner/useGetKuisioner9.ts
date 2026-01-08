import { useQuery } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';

import { apiImonev } from '@/store/api';
import { listInstrument9 } from '@/store/intrument/listData';

import { responseIM08 } from '@/zodSchemas/instrumentSchema';
interface DataResult {
	IM08: responseIM08[];
}

type ResponseAPI = {
	status: number;
	message: string;
	data: DataResult;
};

const useGetKuisioner9 = () => {
	const [, setListData] = useAtom(listInstrument9);

	return useQuery(
		['IM07'],
		async (): Promise<responseIM08[]> => {
			return await apiImonev
				.get(`/api/v1/kuisioner/IM08`, {
					headers: {
						Authorization: 'Bearer ' + Cookies.get('monev-token'),
					},
				})
				.then((response) => {
					const result = response.data as ResponseAPI;
					const data = {
						...response.data?.data,
						pdf_url: null,
					};
					setListData([data]);
					return result.data.IM08;
				});
		},
		{ enabled: false }
	);
};

export default useGetKuisioner9;
