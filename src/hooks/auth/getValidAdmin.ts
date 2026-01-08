import { useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';

import { apiImonev } from '@/store/api';

export async function useGetValidAdmin() {
	return useQuery(['valid-admin'], async function () {
		apiImonev
			.get('/api/v1/verify/admin', {
				headers: {
					Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
				},
			})
			.then((response) => {
				return response.data;
			});
	});
}
