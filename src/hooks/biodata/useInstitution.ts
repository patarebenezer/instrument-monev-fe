import { useMutation, useQueryClient } from '@tanstack/react-query';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';

import { InstansiSchemaType } from '@/zodSchemas/asalInstansiSchema';

import { Biodata } from '@/types/biodata';

export const useInstitution = () => {
	const { successToast, errorToast } = useAppToast();
	const queryClient = useQueryClient();

	return useMutation(
		async (variables: InstansiSchemaType) => {
			const {
				lastEducation,
				lastMajor,
				institutionName,
				addressInstitution,
				jabatanInstitution,
			} = variables;

			/*
			 * update pmp biodata
			 */

			const submitData: Biodata | object = {
				last_education: lastEducation.value,
				last_major: lastMajor,
				institution_name: institutionName,
				institution_address: addressInstitution,
				job_experience: jabatanInstitution,
			};

			return await apiImonev
				.patch(`/api/v1/biodata/${Cookies.get('pmp-token')}`, submitData, {
					headers: {
						Authorization: 'bearer ' + Cookies.get('monev-token')?.toString(),
					},
				})
				.then((response) => {
					return response.data;
				})
				.catch(() => {
					return;
				});
		},
		{
			onSuccess: (bio) => {
				if (bio !== undefined) {
					queryClient.invalidateQueries({
						queryKey: ['get-biodata-user'],
					});
				}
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
