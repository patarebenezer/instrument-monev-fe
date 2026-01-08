import { format, parse } from 'date-fns';
import Cookies from 'js-cookie';
import omit from 'lodash/omit';

import { apiImonev } from '@/store/api';

import { instrumentPendampinganType } from '@/zodSchemas/instrumentSchema';

const formatDateString = (dateString: string) => {
	const parsedDate = parse(dateString, 'dd-MM-yyyy', new Date());
	return format(parsedDate, "yyyy-MM-dd'T'HH:mm:ss.SSSX");
};

export const saveSubmissionKuesioner = async (
	variables: instrumentPendampinganType
) => {
	const token = Cookies.get('monev-token');

	const updatedVariables = {
		...variables,
		waktu_pendampingan: formatDateString(variables.waktu_pendampingan),
		// id: variables.id_jotform ?? variables.id,
	};
	let url = '';

	url =
		updatedVariables.mode === 'create'
			? '/api/v1/kuisioner/2023/IE01'
			: `/api/v1/kuisioner/2023/IE01/${variables.id}`;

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
