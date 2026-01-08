import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { NewInstrumentInfo } from '@/types/instrument';

export type SchemaConfirmation = {
	status: string;
	step_status: number;
	id: string;
	isBackToDraft?: boolean;
};

export const useKonfirmasiPembuatanForm = () => {
	const { successToast, errorToast } = useAppToast();
	const queryClient = useQueryClient();

	return useMutation<NewInstrumentInfo, AxiosError, SchemaConfirmation>(
		async (variables: SchemaConfirmation) => {
			const { id, status, step_status, isBackToDraft } = variables;
			try {
				let result;
				// eslint-disable-next-line unicorn/prefer-ternary
				if (isBackToDraft) {
					result = await apiImonev.patch(
						`/api/v1/form-management/to-draft/${id}`,
						{
							status,
							step_status,
						},
						{
							headers: {
								Authorization: 'Bearer ' + Cookies.get('monev-token'),
							},
						}
					);
				} else {
					result = await apiImonev.patch(
						`/api/v1/form-management/status/${id}?phase=1`,
						{
							status,
							step_status,
						},
						{
							headers: {
								Authorization: 'Bearer ' + Cookies.get('monev-token'),
							},
						}
					);
				}
				// Validasi respons dan status HTTP
				if (result.status !== 200) {
					throw new Error(`Request failed with status ${result.status}`);
				}
				return result.data;
			} catch (error) {
				console.error('Error in mutation function:', error);
				throw error;
			}
		},
		{
			onSuccess: () => {
				queryClient.invalidateQueries(['list-data-dashboard']);
				successToast({
					title: `Konfirmasi anda sukses`,
				});
			},
			onError: (error: AxiosError) => {
				let errorMessage = 'Terjadi kesalahan pada sistem';
				if (error.request?.response) {
					try {
						errorMessage = JSON.parse(
							error.request.response
						).message.toString();
					} catch (parseError) {
						console.error('Error parsing error response:', parseError);
					}
				}
				errorToast({
					description: errorMessage,
				});
			},
		}
	);
};
