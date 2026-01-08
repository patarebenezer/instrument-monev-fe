import { useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import { useState } from 'react';

import { apiImonev } from '@/store/api';

import { Biodata } from '@/types/biodata';

export const biodataUserQuery = 'get-biodata-user';

const useGetBiodataByNIK = (nik: string | undefined) => {
	const [bioSelected, setBioSelected] = useState<Biodata | null>(null);

	const { refetch, isLoading } = useQuery(
		[biodataUserQuery],
		async (): Promise<Biodata | undefined> => {
			if (nik === undefined) {
				return undefined;
			} else {
				await apiImonev
					.get(`/api/v1/biodata/${nik}`, {
						headers: {
							Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
						},
					})
					.then((reulstData) => {
						const { data: query } = reulstData;
						if (query.length === 0) {
							setBioSelected(null);
						} else {
							setBioSelected({
								id_biodata_pmp: query.data[0]?.user_id,
								id: query.data[0]?.id,
								nik: query.data[0]?.nik,
								fullName: query.data[0]?.full_name,
								pob: query.data[0]?.pob,
								dob: query.data[0]?.dob,
								pns: query.data[0]?.pns,
								unitPns: query.data[0]?.unit_pns,
								nip: query.data[0]?.nip,
								hp: query.data[0]?.phone,
								whatsapp: query.data[0]?.whatsapp,
								accountNumber: query.data[0]?.account_number,
								nameOwnerBank: query.data[0]?.name_owner_bank,
								nameBank: query.data[0]?.name_bank,
								npwp: query.data[0]?.npwp,
								address: query.data[0]?.address,
								provinceCode: query.data[0]?.province_code,
								regencyCode: query.data[0]?.regency_code,
								districtCode: query.data[0]?.district_code,
								gender: query.data[0]?.gender,
								villageCode: query.data[0]?.village_code,
								patchAvatar: query.data[0]?.patch_avatar,
								lastEducation: query.data[0]?.last_education,
								lastMajor: query.data[0]?.last_major,
								institutionName: query.data[0]?.institution_name,
								institutionAddress: query.data[0]?.institution_address,
								institutionRegencyCode:
									query.data[0]?.institution_regency_code
										?.toString()
										.replace('ID', '') ?? '',
								jobExperience: query.data[0]?.job_experience,
								groupPns: query.data[0]?.group_pns,
								institution_province_code:
									query.data[0]?.institution_province_code,
								positionPns: query.data[0]?.position_pns,

								pelakuPerjadin: query.data[0]?.pelaku_perjadin,
								jabatan_provinsi_id: query.data[0]?.jabatan_provinsi_id,
								jabatan_kabupaten_id: query.data[0]?.jabatan_kabupaten_id,
								lsp_id: query.data[0]?.lsp_id,
								cabang_bank: query.data[0]?.cabang_bank,
								ttd_pelaku_perjadin: query.data[0]?.ttd_pelaku_perjadin,
								input_by_lms: query.data[0]?.input_by_lms,

								no_telepon_is_verified: query.data[0]?.no_telepon_is_verified,
								nip_is_verified: query.data[0]?.nip_is_verified,
							});
						}
					})
					.catch(() => {
						console.error('terjadi kesalahan');
					});
			}
		}
	);

	return {
		refetch,
		isLoading,
		bioSelected,
	};
};

export default useGetBiodataByNIK;
