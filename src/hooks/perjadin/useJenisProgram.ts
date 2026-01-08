import { useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';

import { apiImonev } from '@/store/api';

export const useJenisProgram = () => {
	return useQuery(['JenisProgram'], async () => {
		return await apiImonev
			.get('/api/v1/kuisioner/', {
				headers: {
					Authorization: 'Bearer ' + Cookies.get('monev-token'),
				},
			})
			.then((result) => {
				return Object.keys(result.data.data).map((value, index, array) => {
					return array[index];
				});
			});
	});
};
