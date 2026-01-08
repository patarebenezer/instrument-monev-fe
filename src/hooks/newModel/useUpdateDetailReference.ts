import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { GenerateNewInstrument } from '@/types/instrument';

type UpdateIDForm = {
	id: string;
	detail_reference: object[];
	data_reference: object;
};

export const useUpdateDetailReference = () => {
	const { successToast, errorToast } = useAppToast();

	return useMutation<GenerateNewInstrument, AxiosError, UpdateIDForm>(
		async (variables: UpdateIDForm) => {
			try {
				return await apiImonev
					.patch(
						`/api/v1/form-management/detail-reference/${variables.id}`,
						variables,
						{
							headers: {
								Authorization: 'Bearer ' + Cookies.get('monev-token'),
							},
						}
					)
					.then((result) => {
						return result.data;
					});
			} catch {
				errorToast({
					description: 'Terjadi kesalahan penginputan data',
				});
				throw new Error('Update failed');
			}
		},
		{
			onSuccess: () => {
				successToast({
					title: `Perubahan form berhasil`,
				});
			},
			onError: (error: AxiosError) => {
				errorToast({
					description:
						JSON.parse(error.request?.response).message.toString() ??
						'Terjadi kesalahan pada sistem',
				});
			},
		}
	);
};
