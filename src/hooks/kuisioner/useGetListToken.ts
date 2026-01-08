import { useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';

import { apiImonev } from '@/store/api';

import { dataListTokenInstrument } from '@/pages/token';

const useGetListToken = () => {
	return useQuery(
		['list-token-instrument'],
		async (): Promise<dataListTokenInstrument[]> => {
			return await apiImonev
				.get('/api/v1/form-token/admin', {
					headers: {
						Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
					},
				})
				.then((response) => {
					return response.data?.data;
				});
		}
	);
};

export default useGetListToken;
