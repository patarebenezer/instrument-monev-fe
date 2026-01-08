import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { GenerateNewInstrument } from '@/types/instrument';

type UpdateIDForm = {
	id: string;
	id_form: string;
	id_form_test: string;
	reference_file: boolean;
	status: string;
	step_status: number;
};

export const useAddIDForm = () => {
	const { successToast, errorToast } = useAppToast();

	return useMutation<GenerateNewInstrument, AxiosError, UpdateIDForm>(
		async (variables: UpdateIDForm) => {
			try {
				return await apiImonev
					.patch(
						`/api/v1/form-management/status/${variables.id}?phase=2`,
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
