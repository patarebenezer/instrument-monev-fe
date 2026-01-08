import { useQuery } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';

import { apiImonev } from '@/store/api';
import { listInstrument2 } from '@/store/intrument/listData';

import { instrumentPendampinganResponseType } from '@/zodSchemas/instrumentSchema';

interface DataResult {
	IE01: instrumentPendampinganResponseType[];
}

type ResponseAPI = {
	status: number;
	message: string;
	data: DataResult;
};

const useGetKuisioner2 = () => {
	const [, setListData] = useAtom(listInstrument2);

	return useQuery(
		['IE01'],
		async (): Promise<instrumentPendampinganResponseType[]> => {
			return await apiImonev
				.get(`/api/v1/kuisioner/IE01`, {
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
					return result.data.IE01;
				});
		},
		{ enabled: false }
	);
};

export default useGetKuisioner2;
