import { useQuery } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';

import { apiImonev } from '@/store/api';
import { listInstrument6 } from '@/store/intrument/listData';

import { responseIM05 } from '@/zodSchemas/instrumentSchema';
interface DataResult {
	IM05: responseIM05[];
}

type ResponseAPI = {
	status: number;
	message: string;
	data: DataResult;
};

const useGetKuisioner6 = () => {
	const [, setListData] = useAtom(listInstrument6);

	return useQuery(
		['IM05'],
		async (): Promise<responseIM05[]> => {
			return await apiImonev
				.get(`/api/v1/kuisioner/IM05`, {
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
					return result.data.IM05;
				});
		},
		{ enabled: false }
	);
};

export default useGetKuisioner6;
