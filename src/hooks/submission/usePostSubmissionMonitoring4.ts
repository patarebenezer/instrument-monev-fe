import { format, parse } from 'date-fns';
import Cookies from 'js-cookie';
import omit from 'lodash/omit';

import { apiImonev } from '@/store/api';

import { IM04Type } from '@/zodSchemas/instrumentSchema';

const formatDateString = (dateString: string) => {
	const parsedDate = parse(dateString, 'dd-MM-yyyy', new Date());
	return format(parsedDate, "yyyy-MM-dd'T'HH:mm:ss.SSSX");
};

export const saveSubmissionMonitoring4 = async (variables: IM04Type) => {
	const token = Cookies.get('monev-token');
	const updatedVariables = {
		...variables,
		waktu_monitoring: formatDateString(variables.waktu_monitoring),
		tanggal_mulai_pelatihan: formatDateString(
			variables.tanggal_mulai_pelatihan
		),
		tanggal_selesai_pelatihan: formatDateString(
			variables.tanggal_selesai_pelatihan
		),
	};

	let url = '';
	url =
		updatedVariables.mode === 'create'
			? '/api/v1/kuisioner/2023/IM04'
			: `/api/v1/kuisioner/2023/IM04/${updatedVariables.id}`;
	try {
		return await (updatedVariables.mode === 'create'
			? apiImonev.post(url, omit(updatedVariables, ['id', 'mode']), {
					headers: {
						Authorization: `Bearer ${token}`,
					},
			  })
			: apiImonev.patch(url, omit(updatedVariables, ['id', 'mode']), {
					headers: {
						Authorization: `Bearer ${token}`,
					},
			  }));
	} catch {
		throw new Error('Failed Post');
	}
};
