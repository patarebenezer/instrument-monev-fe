import { useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { NewInstrumentInfo } from '@/types/instrument';

const useGetNewFormModel = () => {
	const { errorToast } = useAppToast();

	return useQuery(
		['list-data-dashboard'],
		async (): Promise<NewInstrumentInfo[] | undefined> => {
			const response = await apiImonev.get(`/api/v1/form-management`, {
				headers: {
					Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
				},
			});
			return response.data?.data;
		},
		{
			onError: () => {
				errorToast({
					title: 'Terjadi kesalahan mendapatkan update data',
				});
			},
		}
	);
};

export default useGetNewFormModel;
