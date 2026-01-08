/* eslint-disable sonarjs/no-duplicated-branches */
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useAtomValue, useSetAtom } from 'jotai';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';
import { formNameSelectedAtom } from '@/store/instrument';
import { tokenForm } from '@/store/intrument/form';

import { TokenSchema } from '@/zodSchemas/formInputTokenSchema';

import { ConfimToken } from '@/types/instrument';

export const useInputToken = () => {
	const router = useRouter();
	const { successToast, errorToast } = useAppToast();
	const setTitle = useSetAtom(formNameSelectedAtom);

	const tokenInput = useAtomValue(tokenForm);

	// eslint-disable-next-line sonarjs/cognitive-complexity
	return useMutation(async (variables: TokenSchema) => {
		return await apiImonev
			.post(
				`/api/v1/form-token/confirm`,
				{ token: variables.token ?? tokenInput },
				{
					headers: {
						Authorization: 'bearer ' + Cookies.get('monev-token')?.toString(),
					},
				}
			)
			.then((response) => {
				const result = response.data as ConfimToken;
				const kodeKuisioner = result?.data?.kode_kuisioner;
				successToast({
					title: `${'Token berhasil terbuka'}`,
				});

				const isMonitoring = kodeKuisioner.includes('IM');
				const isKegiatanKomponen = kodeKuisioner.includes('IE');
				const isEvaluasi = kodeKuisioner.includes('EVA');

				const keyParameters =
					result.data?.typeInstrument?.detail_reference?.filter(
						(item) => item.isKey === true
					);
				if (isMonitoring) {
					setTitle(result.data.typeInstrument.name_form ?? 'Monitoring');
					router.push({
						pathname: `/instrument/monitoring/${kodeKuisioner}`,
						query: {
							formId: result.data.typeInstrument.id_form,
							from: result.data.typeInstrument.kode_instrument,
							title: result.data.typeInstrument.name_form,
							name: 'monitoring',
							instrumentId: kodeKuisioner,
							mode: 'view',
							token: result.data.token,
							parameter: !!keyParameters && keyParameters[0].column_reference,
							reference: JSON.stringify(
								result.data.typeInstrument.detail_reference
							),
						},
					});
				} else if (isKegiatanKomponen) {
					setTitle(
						result.data.typeInstrument.name_form ?? 'Kegiatan Komponent'
					);
					router.push({
						pathname: `/instrument/kegiatan_komponent/${kodeKuisioner}`,
						query: {
							formId: result.data.typeInstrument.id_form,
							from: result.data.typeInstrument.kode_instrument,
							title: result.data.typeInstrument.name_form,
							name: 'kegiatan_komponent',
							instrumentId: kodeKuisioner,
							mode: 'view',
							token: result.data.token,
							parameter: !!keyParameters && keyParameters[0].column_reference,
							reference: JSON.stringify(
								result.data.typeInstrument.detail_reference
							),
						},
					});
				} else if (isEvaluasi) {
					setTitle(result.data.typeInstrument.name_form ?? 'Evaluasi');
					router.push({
						pathname: `/instrument/evaluasi/${kodeKuisioner}`,
						query: {
							formId: result.data.typeInstrument.id_form,
							from: result.data.typeInstrument.kode_instrument,
							title: result.data.typeInstrument.name_form,
							name: 'evaluasi',
							instrumentId: kodeKuisioner,
							mode: 'view',
							token: result.data.token,
							parameter: !!keyParameters && keyParameters[0].column_reference,
							reference: JSON.stringify(
								result.data.typeInstrument.detail_reference
							),
						},
					});
				}

				return response.data;
			})
			.catch((error: AxiosError) => {
				return errorToast({
					description:
						JSON.parse(error.request?.response).message.toString() ??
						'Terjadi kesalahan pada sistem',
				});
			});
	});
};
