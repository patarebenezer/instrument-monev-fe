import { useQuery } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';

import { apiImonev } from '@/store/api';
import { listInstrument } from '@/store/intrument/listData';

import { responseIM01 } from '@/zodSchemas/instrumentSchema';

interface DataResult {
	IM01: responseIM01[];
}

type ResponseAPI = {
	status: number;
	message: string;
	data: DataResult;
};

const useGetKuisioner = () => {
	const [, setListData] = useAtom(listInstrument);

	return useQuery(
		['IM01'],
		async (): Promise<responseIM01[]> => {
			return await apiImonev
				.get(`/api/v1/kuisioner/IM01`, {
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
					return result.data.IM01;
				});
		},
		{ enabled: false }
	);
};

export default useGetKuisioner;
