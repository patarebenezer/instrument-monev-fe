import { format, parse } from 'date-fns';
import Cookies from 'js-cookie';
import omit from 'lodash/omit';

import { apiImonev } from '@/store/api';

import { IM06Type } from '@/zodSchemas/instrumentSchema';

const formatDateString = (dateString: string) => {
	const parsedDate = parse(dateString, 'dd-MM-yyyy', new Date());
	return format(parsedDate, "yyyy-MM-dd'T'HH:mm:ss.SSSX");
};

export const saveSubmissionMonitoring6 = async (variables: IM06Type) => {
	const token = Cookies.get('monev-token');
	const updatedVariables = {
		...variables,
		waktu_monitoring: formatDateString(variables.waktu_monitoring),
	};

	let url = '';
	url =
		updatedVariables.mode === 'create'
			? '/api/v1/kuisioner/2023/IM06'
			: `/api/v1/kuisioner/2023/IM06/${updatedVariables.id}`;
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
