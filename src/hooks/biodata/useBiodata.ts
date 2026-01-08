import { useMutation, useQueryClient } from '@tanstack/react-query';
import { formatISO } from 'date-fns';
import { useAtomValue } from 'jotai';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';
import { currentUserAtom } from '@/store/auth';
import { kabupatenUser, kecamatanUser, provinsiUser } from '@/store/provinsi';

import { BiodataSchemaType } from '@/zodSchemas/profileInfoSchema';

import { Biodata } from '@/types/biodata';

export const useBiodata = () => {
	const { successToast, errorToast } = useAppToast();
	const queryClient = useQueryClient();

	const userInfo = useAtomValue(currentUserAtom);
	const provinsiValue = useAtomValue(provinsiUser);
	const kabupatenValue = useAtomValue(kabupatenUser);
	const kecamatanValue = useAtomValue(kecamatanUser);

	return useMutation(
		async (variables: BiodataSchemaType) => {
			const DOB = variables.dob.split('/');
			const dateFormat = formatISO(
				new Date(
					Number.parseInt(DOB[2]),
					Number.parseInt(DOB[1]),
					Number.parseInt(DOB[0])
				)
			);

			const submitData: Biodata | object = {
				full_name: variables.fullName,
				nik: variables.nik.toString(),
				phone: variables.phone.toString(),
				whatsapp: variables.whatsapp.toString(),
				gender: variables.gender.value,
				pob: variables.pob,
				dob: dateFormat,
				address: variables.address,
				province_code: provinsiValue?.provinceCode,
				regency_code: kabupatenValue?.regencyCode,
				district_code: kecamatanValue?.districtCode,
				pelaku_perjadin: variables.pelakuPerjadin.value,
			};

			const newNIK = variables.nik;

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
					Cookies.remove('pmp-token');
					Cookies.set('pmp-token', newNIK.toString());
					return response.data;
				})
				.catch(() => {
					return;
				});

			return true;
		},
		{
			onSuccess: (bio) => {
				if (bio === true) {
					queryClient.invalidateQueries({
						queryKey: ['get-biodata-user'],
					});
				}
				successToast({
					title: `${'Update Biodata Success'}`,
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
