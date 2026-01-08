import { useQuery } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';

import { apiImonev } from '@/store/api';
import { listInstrument4 } from '@/store/intrument/listData';

import { responseIM03 } from '@/zodSchemas/instrumentSchema';
interface DataResult {
	IM03: responseIM03[];
}

type ResponseAPI = {
	status: number;
	message: string;
	data: DataResult;
};

const useGetKuisioner4 = () => {
	const [, setListData] = useAtom(listInstrument4);

	return useQuery(
		['IM03'],
		async (): Promise<responseIM03[]> => {
			return await apiImonev
				.get(`/api/v1/kuisioner/IM03`, {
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
					return result.data.IM03;
				});
		},
		{ enabled: false }
	);
};

export default useGetKuisioner4;
