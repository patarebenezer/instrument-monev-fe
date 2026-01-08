import { useQuery } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';

import { apiImonev } from '@/store/api';
import { listInstrument10 } from '@/store/intrument/listData';

import { responseIM09 } from '@/zodSchemas/instrumentSchema';
interface DataResult {
	IM09: responseIM09[];
}

type ResponseAPI = {
	status: number;
	message: string;
	data: DataResult;
};

const useGetKuisioner10 = () => {
	const [, setListData] = useAtom(listInstrument10);

	return useQuery(
		['IM09'],
		async (): Promise<responseIM09[]> => {
			return await apiImonev
				.get(`/api/v1/kuisioner/IM09`, {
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
					return result.data.IM09;
				});
		},
		{ enabled: false }
	);
};

export default useGetKuisioner10;
