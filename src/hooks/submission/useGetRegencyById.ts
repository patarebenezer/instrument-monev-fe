import { apiImonev } from '@/store/api';

export const getRegencyById = async (
	provinceId: string | number,
	regencyId: string | number,
	mode: boolean,
	instrument: string
) => {
	try {
		if (mode === true && !['IM03', 'IM04', 'IM07'].includes(instrument)) {
			const response = await apiImonev.get(
				`/api/v1/administation/province/${provinceId}/regency/${regencyId}`
			);

			return response.data?.data?.regency_name;
		} else {
			return true;
		}
	} catch (error) {
		console.error('Error fetching province by id:', error);
		throw error;
	}
};
