import { useQuery } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';

import { ResponseInstrumentUser } from '@/hooks/newModel/useGetUserInstrument';
import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';
import { GlobalInstrumentType } from '@/store/intrument/newModelInstrument';
import { sidebarLink } from '@/store/UI';

import { LinkSidebars } from '@/types/userManagement';

export type AccumulatorType = {
	params: {
		id: string;
	};
	query: {
		form: string;
		name: string;
	};
	name: string;
}[];

export const getIdForm = async (kode: string) => {
	return await apiImonev
		.get(`/api/v1/automate_instrument/${kode}`, {
			headers: {
				Authorization: 'Bearer ' + Cookies.get('monev-token'),
			},
		})
		.then((response) => {
			const result = response.data as ResponseInstrumentUser;

			Cookies.set('form', result.data.instrument[0].kode_kuisioner);
			return result.data.instrument;
		});
};

export const getDataFromType = async (type: string) => {
	return await apiImonev
		.get(`api/v1/server/instrument?form=${type}`, {
			headers: {
				Authorization: 'Bearer ' + Cookies.get('monev-token'),
			},
		})
		.then((response) => {
			const result = response.data?.data as GlobalInstrumentType;

			getIdForm(result.instrument[0].kode_kuisioner);
			return result.instrument;
		});
};

export async function getListFormData() {
	const response = await apiImonev.get('/api/v1/server/path');
	const menuData = response.data?.data as LinkSidebars[];

	const paths: AccumulatorType = menuData.reduce<AccumulatorType>(
		(accumulator, menuItem) => {
			if (menuItem.subMenus) {
				const nameInstrument = menuItem.name;
				const submenuPaths = menuItem.subMenus.map((submenuItem) => ({
					params: { id: submenuItem.id.toString() },
					query: {
						form: submenuItem.type.toString(),
						name: submenuItem.name.toString(),
					},
					name: nameInstrument,
				}));
				return [...accumulator, ...submenuPaths];
			}
			return accumulator;
		},
		[]
	);
	return paths;
}

const useGetListLink = () => {
	const { errorToast } = useAppToast();
	const [_listSidebarLink, setListSidebarLink] = useAtom(sidebarLink);

	return useQuery(
		['list-core-instruemnt'],
		async (): Promise<LinkSidebars[] | undefined> => {
			return await apiImonev
				.get('/api/v1/server/path')
				.then((response) => {
					const result = response.data?.data as LinkSidebars[];
					setListSidebarLink(result);

					return response.data?.data;
				})
				.catch(() => {
					errorToast({
						title: 'Terjadi kesalahan mendapatkan update data',
					});
				});
		}
	);
};

export default useGetListLink;
