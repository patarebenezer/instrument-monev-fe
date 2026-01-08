import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { ManagementFormSchemaType } from '@/zodSchemas/loginFormSchema';

import { GenerateNewInstrument } from '@/types/instrument';

export const useNewModelForm = () => {
	const { successToast, errorToast } = useAppToast();

	return useMutation<
		GenerateNewInstrument,
		AxiosError,
		ManagementFormSchemaType
	>(
		async (variables: ManagementFormSchemaType) => {
			const formData = new FormData();
			for (const key in variables) {
				if (Object.hasOwnProperty.call(variables, key)) {
					const value = variables[key as keyof ManagementFormSchemaType];

					if (value instanceof File) {
						formData.append(key, value, value.name);
					} else if (Array.isArray(value)) {
						for (const [index, item] of value.entries()) {
							formData.append(`${key}[${index}]`, item);
						}
					} else if (typeof value === 'object' && 'label' in value) {
						formData.append(key, value.label.toString());
					} else {
						formData.append(key, value.toString());
					}
				}
			}

			try {
				return await apiImonev
					.post(`/api/v1/form-management`, formData, {
						headers: {
							Authorization: 'Bearer ' + Cookies.get('monev-token'),
						},
					})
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
					title: `Pembuatan form berhasil`,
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
