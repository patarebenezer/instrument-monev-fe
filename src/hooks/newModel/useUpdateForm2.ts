import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { ManagementEditFormSchema3Type } from '@/zodSchemas/loginFormSchema';

import { GenerateNewInstrument } from '@/types/instrument';

export const useUpdateForm2 = () => {
	const { successToast, errorToast } = useAppToast();

	return useMutation<
		GenerateNewInstrument,
		AxiosError,
		ManagementEditFormSchema3Type
	>(
		async (
			variables: ManagementEditFormSchema3Type
			// eslint-disable-next-line sonarjs/cognitive-complexity
		) => {
			try {
				const formData = new FormData();

				for (const key in variables) {
					if (Object.hasOwnProperty.call(variables, key)) {
						const value = variables[key as keyof ManagementEditFormSchema3Type];

						if (value instanceof File) {
							formData.append(key, value, value.name);
						} else if (Array.isArray(value)) {
							for (const [index, item] of value.entries()) {
								formData.append(`${key}[${index}]`, item.toString());
							}
						} else if (typeof value === 'object' && 'label' in value) {
							formData.append(key, value.label.toString());
						} else {
							formData.append(key, value.toString());
						}
					}
				}
				return await apiImonev
					.patch(`/api/v1/form-management/2/${variables.id}`, formData, {
						headers: {
							Authorization: 'Bearer ' + Cookies.get('monev-token'),
						},
					})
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
