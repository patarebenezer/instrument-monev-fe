import { useQuery } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';

import { apiImonev } from '@/store/api';
import { listInstrument7 } from '@/store/intrument/listData';

import { responseIM06 } from '@/zodSchemas/instrumentSchema';
interface DataResult {
	IM06: responseIM06[];
}

type ResponseAPI = {
	status: number;
	message: string;
	data: DataResult;
};

const useGetKuisioner7 = () => {
	const [, setListData] = useAtom(listInstrument7);

	return useQuery(
		['IM06'],
		async (): Promise<responseIM06[]> => {
			return await apiImonev
				.get(`/api/v1/kuisioner/IM06`, {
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
					return result.data.IM06;
				});
		},
		{ enabled: false }
	);
};

export default useGetKuisioner7;
