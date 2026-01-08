import { useMutation } from '@tanstack/react-query';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { RekeningSchemaType } from '@/zodSchemas/rekeningSchema';

export const useRekening = () => {
	const { successToast, errorToast } = useAppToast();
	return useMutation(
		async (variables: RekeningSchemaType) => {
			return {
				data: variables,
			};
		},
		{
			onSuccess: (bio) => {
				successToast({
					title: `${bio}, anda berhasil disimpan`,
				});
			},
			onError: (error) => {
				console.error(error);

				const parseError = error as Parse.Error;

				errorToast({
					description: parseError?.message ?? 'Terjadi kesalahan',
				});
			},
		}
	);
};
