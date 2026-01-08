import { useQuery } from '@tanstack/react-query';
import { useSetAtom } from 'jotai';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';
import { totalSubmition } from '@/store/intrument/form';

export interface Response {
	kode: string;
	total: number;
}

const useGetTotalSubmition = () => {
	const { errorToast } = useAppToast();
	const setTotalSubmitiona = useSetAtom(totalSubmition);

	return useQuery(
		['list-core-instruemnt'],
		async (): Promise<Response[] | undefined> => {
			return await apiImonev
				.get('/api/v1/server/total-submition', {
					headers: {
						Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
					},
				})
				.then((response) => {
					const result = response.data?.data as Response[];

					setTotalSubmitiona(result);
					return response.data?.data;
				})
				.catch(() => {
					errorToast({
						title: 'Terjadi kesalahan mendapatkan update data',
					});
				});
		}
	);
};

export default useGetTotalSubmition;
