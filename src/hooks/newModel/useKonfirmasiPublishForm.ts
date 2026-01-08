import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { NewInstrumentInfo } from '@/types/instrument';

export type SchemaConfirmation = {
	status: string;
	step_status: number;
	id: string;
	form_type: string;
	name_form: string;
	id_form: string;
	id_form_test: string;
	lembaga: string;
	form_kode_lembaga: string;
	kode_form?: string;
};

export const useKonfirmasiPublishForm = () => {
	const { successToast, errorToast } = useAppToast();

	// eslint-disable-next-line unicorn/consistent-function-scoping
	const stringGen = () => {
		let text = '';

		const charset = 'abcdefghijklmnopqrstuvwxyz0123456789';

		for (let index = 0; index < 10; index++) {
			text += charset.charAt(Math.floor(Math.random() * charset.length));
		}

		return text.toUpperCase();
	};

	return useMutation<NewInstrumentInfo, AxiosError, SchemaConfirmation>(
		async (variables: SchemaConfirmation) => {
			const {
				id,
				status,
				step_status,
				form_type,
				name_form,
				id_form,
				lembaga,
				form_kode_lembaga,
			} = variables;

			try {
				return await apiImonev
					.patch(
						`/api/v1/form-management/publish/${id}`,
						{
							status: status,
							step_status: step_status,
							type_kuisioner: form_type,
							name_form: name_form,
							randomId: stringGen(),
							id_jotform: id_form,
							lembaga: lembaga,
							form_kode_lembaga: form_kode_lembaga,
						},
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
				throw new Error('Login failed');
			}
		},
		{
			onSuccess: () => {
				successToast({
					title: `Konfirmasi anda sukses`,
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
