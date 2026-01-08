import { useQuery } from '@tanstack/react-query';
import { useAtomValue, useSetAtom } from 'jotai';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';
import { dataUserTokenAtom } from '@/store/intrument/dataDashboard';
import { queryParametersFilterDashboard } from '@/store/perjadin/permohonan';

import { UserTokenInstrument } from '@/types/dataDashboard';

const useGetDataTokenUser = () => {
	const { errorToast } = useAppToast();
	const setDataUserToken = useSetAtom(dataUserTokenAtom);
	const queryParameters = useAtomValue(queryParametersFilterDashboard);

	const { jenisInstrument } = queryParameters;

	return useQuery(
		['list-data-dashboard'],
		async (): Promise<UserTokenInstrument[] | undefined> => {
			// eslint-disable-next-line unicorn/prefer-ternary
			if (!!jenisInstrument && jenisInstrument.value.length > 0) {
				return await apiImonev
					.get(`/api/v1/report/token?kode=${jenisInstrument.value}`, {
						headers: {
							Authorization:
								// eslint-disable-next-line sonarjs/no-duplicate-string
								'Bearer ' + Cookies.get('monev-token')?.toString(),
						},
					})
					.then((response) => {
						const result = response.data?.data;
						setDataUserToken(result);
						return response.data?.data;
					})
					.catch(() =>
						errorToast({
							title: `Tidak ada data pada ${jenisInstrument.label}`,
						})
					);
			} else {
				return await apiImonev
					.get('/api/v1/report/token', {
						headers: {
							Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
						},
					})
					.then((response) => {
						const result = response.data?.data;
						setDataUserToken(result);
						return response.data?.data;
					})
					.catch(() => {
						errorToast({
							title: 'Gagal memuat data dashboard',
						});
					});
			}
		}
	);
};

export default useGetDataTokenUser;
