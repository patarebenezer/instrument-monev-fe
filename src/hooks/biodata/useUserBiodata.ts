import { useQuery } from '@tanstack/react-query';
import { useAtom, useSetAtom } from 'jotai';
import Cookies from 'js-cookie';

import { apiImonev } from '@/store/api';
import { biodataUser } from '@/store/biodata';
import { kabupatenUser, kecamatanUser, provinsiUser } from '@/store/provinsi';

import { Biodata } from '@/types/biodata';

export const biodataUserQuery = 'get-biodata-user';

export const useUserBiodata = async () => {
	const setBiodataUser = useSetAtom(biodataUser);

	const [adm1, setAdm1] = useAtom(provinsiUser);
	const [adm2, setAdm2] = useAtom(kabupatenUser);
	const [adm3, setAdm3] = useAtom(kecamatanUser);

	return useQuery([biodataUserQuery], async (): Promise<Biodata | unknown> => {
		return await apiImonev
			.get(`/api/v1/biodata/${Cookies.get('pmp-token')}`, {
				headers: {
					Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
				},
			})
			.then((reulstData) => {
				const { data: query } = reulstData;

				return Promise.all([
					setBiodataUser({
						id_biodata_pmp: query.data[0]?.user_id,
						id: query.data[0]?.id,
						nik: query.data[0]?.nik,
						fullName: query.data[0]?.full_name,
						pob: query.data[0]?.pob,
						dob: new Date(query.data[0]?.dob).toISOString(),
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
						institution_province_code: query.data[0]?.institution_province_code,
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
					}),
					setAdm1({
						...adm1,
						provinceCode: query.data[0]?.province_code,
					}),
					setAdm2({
						...adm2,
						regencyCode: query.data[0]?.regency_code,
					}),
					setAdm3({
						...adm3,
						districtCode: query.data[0]?.district_code,
					}),
				]);
			});
	});
};
