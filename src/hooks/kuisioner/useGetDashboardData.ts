import { useQuery } from '@tanstack/react-query';
import { useAtomValue, useSetAtom } from 'jotai';
import Cookies from 'js-cookie';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';
import { dataDashboardAtom } from '@/store/intrument/dataDashboard';
import { queryParametersFilterDashboard } from '@/store/perjadin/permohonan';

import { DataDashboard } from '@/types/dataDashboard';

const useGetDashboardData = () => {
	const { errorToast } = useAppToast();
	const setDataDashboard = useSetAtom(dataDashboardAtom);
	const queryParameters = useAtomValue(queryParametersFilterDashboard);

	const { jenisInstrument, regionInstrument } = queryParameters;

	return useQuery(
		['list-data-dashboard'],
		async (): Promise<DataDashboard[] | undefined> => {
			if (
				!!jenisInstrument &&
				jenisInstrument.value.length > 0 &&
				!!regionInstrument &&
				regionInstrument.value.length > 0
			) {
				return await apiImonev
					.get(
						`/api/v1/report/filter?kode=${jenisInstrument.value}&province=${regionInstrument?.label}`,
						{
							headers: {
								Authorization:
									// eslint-disable-next-line sonarjs/no-duplicate-string
									'Bearer ' + Cookies.get('monev-token')?.toString(),
							},
						}
					)
					.then((response) => {
						const result = response.data?.data;
						setDataDashboard(result);
						return response.data?.data;
					})
					.catch(() =>
						errorToast({
							title: `Tidak ada data pada ${regionInstrument.label}`,
						})
					);
			} else if (!!jenisInstrument && jenisInstrument.value.length > 0) {
				return await apiImonev
					.get(`/api/v1/report/filter?kode=${jenisInstrument.value}`, {
						headers: {
							Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
						},
					})
					.then((response) => {
						const result = response.data?.data;
						setDataDashboard(result);
						return response.data?.data;
					})
					.catch(() => {
						errorToast({
							title: 'Gagal filter data dashboard',
						});
					});
			} else {
				return await apiImonev
					.get('/api/v1/report/filter', {
						headers: {
							Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
						},
					})
					.then((response) => {
						const result = response.data?.data;
						setDataDashboard(result);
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

export default useGetDashboardData;
