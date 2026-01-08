import { useQuery } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';

import { apiImonev } from '@/store/api';
import { listInstrument8 } from '@/store/intrument/listData';

import { responseIM07 } from '@/zodSchemas/instrumentSchema';
interface DataResult {
	IM07: responseIM07[];
}

type ResponseAPI = {
	status: number;
	message: string;
	data: DataResult;
};

const useGetKuisioner8 = () => {
	const [, setListData] = useAtom(listInstrument8);

	return useQuery(
		['IM07'],
		async (): Promise<responseIM07[]> => {
			return await apiImonev
				.get(`/api/v1/kuisioner/IM07`, {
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
					return result.data.IM07;
				});
		},
		{ enabled: false }
	);
};

export default useGetKuisioner8;
