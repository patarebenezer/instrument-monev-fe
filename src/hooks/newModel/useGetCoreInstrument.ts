import { useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { CoreListInstrument } from '@/types/instrument';

const useGetCoreInstrument = () => {
	const { errorToast } = useAppToast();

	return useQuery(
		['list-core-instruemnt'],
		async (): Promise<CoreListInstrument[] | undefined> => {
			return await apiImonev
				.get('/api/v1/form-management/list-instrument', {
					headers: {
						Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
					},
				})
				.then((response) => {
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

export default useGetCoreInstrument;
