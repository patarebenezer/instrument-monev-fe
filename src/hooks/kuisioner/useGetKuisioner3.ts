import { useQuery } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';

import { apiImonev } from '@/store/api';
import { listInstrument2 } from '@/store/intrument/listData';

import { responseIM02 } from '@/zodSchemas/instrumentSchema';
interface DataResult {
	IM02: responseIM02[];
}

type ResponseAPI = {
	status: number;
	message: string;
	data: DataResult;
};

const useGetKuisioner3 = () => {
	const [, setListData] = useAtom(listInstrument2);

	return useQuery(
		['IM02'],
		async (): Promise<responseIM02[]> => {
			return await apiImonev
				.get(`/api/v1/kuisioner/IM02`, {
					headers: {
						Authorization: 'Bearer ' + Cookies.get('monev-token'),
					},
				})
				.then((response) => {
					const dataFromServer = response.data as ResponseAPI;

					const data = {
						...response.data?.data,
						pdf_url: null,
					};
					setListData([data]);
					return dataFromServer.data.IM02;
				});
		},
		{ enabled: false }
	);
};

export default useGetKuisioner3;
