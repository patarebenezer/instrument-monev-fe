import { apiImonev } from '@/store/api';

export const getProvinceById = async (
	id: string | number,
	mode: boolean,
	instrument: string
) => {
	try {
		if (mode === true && !['IM03', 'IM04', 'IM07'].includes(instrument)) {
			const response = await apiImonev.get(
				`/api/v1/administation/province/${id}`
			);

			return response.data?.data?.name;
		} else {
			return true;
		}
	} catch (error) {
		console.error('Error fetching province by id:', error);
		throw error;
	}
};
