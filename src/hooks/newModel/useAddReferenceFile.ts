import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { ManagementFormSchema3Type } from '@/zodSchemas/loginFormSchema';

import { GenerateNewInstrument } from '@/types/instrument';

export const useAddRefereceFile = () => {
	const { successToast, errorToast } = useAppToast();

	return useMutation<
		GenerateNewInstrument,
		AxiosError,
		ManagementFormSchema3Type
	>(
		// eslint-disable-next-line sonarjs/cognitive-complexity
		async (variables: ManagementFormSchema3Type) => {
			const formData = new FormData();

			for (const key in variables) {
				if (Object.hasOwnProperty.call(variables, key)) {
					const value = variables[key as keyof ManagementFormSchema3Type];

					if (value instanceof File) {
						formData.append(key, value, value.name);
					} else if (Array.isArray(value)) {
						// for (const [index, item] of value.entries()) {
						formData.append(key, JSON.stringify(value));
						// }
						// eslint-disable-next-line sonarjs/no-identical-conditions, no-dupe-else-if
					} else if (Array.isArray(value)) {
						for (const [index, item] of value.entries()) {
							// Check if each item in the array is an object with a "label" property
							if (typeof item === 'object' && 'label' in item) {
								formData.append(`${key}[${index}]`, item.label.toString());
							} else {
								formData.append(`${key}[${index}]`, item.toString());
							}
						}
					} else {
						formData.append(key, value.toString());
					}
				}
			}

			try {
				return await apiImonev
					.post(
						`/api/v1/form-management/add-reference/${variables.id}`,
						formData,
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
