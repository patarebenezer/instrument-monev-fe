import { useMutation } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';
import { currentUserAtom } from '@/store/auth';

import { SchemaPNSType } from '@/zodSchemas/pnsInfoSchema';

import { Biodata } from '@/types/biodata';

export const usePNS = () => {
	const userInfo = useAtomValue(currentUserAtom);

	const { successToast, errorToast } = useAppToast();
	return useMutation(
		async (variables: SchemaPNSType) => {
			const { status, nip, pangkat, golongan, jabatan } = variables;

			const submitData: Biodata | object = {
				pns: Number.parseInt(status.value),
				nip: nip?.toString(),
				unit_pns: pangkat?.value,
				group_pns: golongan?.value,
				position_pns: jabatan,
			};

			await apiImonev
				.patch(
					`/api/v1/biodata/${userInfo?.nik ?? Cookies.get('pmp-token')}`,
					submitData,
					{
						headers: {
							Authorization: 'bearer ' + Cookies.get('monev-token')?.toString(),
						},
					}
				)
				.then((response) => {
					return response.data;
				})
				.catch(() => {
					return;
				});

			return true;
		},
		{
			onSuccess: () => {
				successToast({
					title: `Update Biodata Success`,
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
