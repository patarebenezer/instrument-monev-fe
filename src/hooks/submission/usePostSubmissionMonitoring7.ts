import { format, parse } from 'date-fns';
import Cookies from 'js-cookie';
import omit from 'lodash/omit';

import { apiImonev } from '@/store/api';

import { IM07Type } from '@/zodSchemas/instrumentSchema';

const formatDateString = (dateString: string) => {
	const parsedDate = parse(dateString, 'dd-MM-yyyy', new Date());
	return format(parsedDate, "yyyy-MM-dd'T'HH:mm:ss.SSSX");
};

export const saveSubmissionMonitoring7 = async (variables: IM07Type) => {
	const token = Cookies.get('monev-token');
	const updatedVariables = {
		...variables,
		waktu_monitoring: formatDateString(variables.waktu_monitoring),
		jawaban_waktu_pelaksanaan_bimtek_1: formatDateString(
			variables.jawaban_waktu_pelaksanaan_bimtek_1
		),
		jawaban_waktu_pelaksanaan_bimtek_2: formatDateString(
			variables.jawaban_waktu_pelaksanaan_bimtek_2
		),
	};

	let url = '';
	url =
		updatedVariables.mode === 'create'
			? '/api/v1/kuisioner/2023/IM07'
			: `/api/v1/kuisioner/2023/IM07/${updatedVariables.id}`;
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
