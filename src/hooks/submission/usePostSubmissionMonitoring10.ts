import Cookies from 'js-cookie';
import omit from 'lodash/omit';

import { apiImonev } from '@/store/api';

import { IM10Type } from '@/zodSchemas/instrumentSchema';

export const saveSubmissionMonitoring10 = async (
	variables: IM10Type,
	isTest: boolean
) => {
	const token = Cookies.get('monev-token');
	const updatedVariables = {
		...variables,
	};

	try {
		return await apiImonev.post(
			isTest
				? `/api/v1/automate_instrument?isTest=${isTest}`
				: '/api/v1/automate_instrument',
			omit(updatedVariables, ['id', 'mode']),
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			}
		);
	} catch {
		throw new Error('Failed Post');
	}
};
