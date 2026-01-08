import { useQuery } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';

import { apiImonev } from '@/store/api';
import { listInstrument5 } from '@/store/intrument/listData';

import { responseIM04 } from '@/zodSchemas/instrumentSchema';

interface DataResult {
	IM04: responseIM04[];
}

type ResponseAPI = {
	status: number;
	message: string;
	data: DataResult;
};

const useGetKuisioner5 = () => {
	const [, setListData] = useAtom(listInstrument5);

	return useQuery(
		['IM04'],
		async (): Promise<responseIM04[]> => {
			return await apiImonev
				.get(`/api/v1/kuisioner/IM04`, {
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
					return result.data.IM04;
				});
		},
		{ enabled: false }
	);
};

export default useGetKuisioner5;
