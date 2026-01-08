import { useMutation } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useAtomValue } from 'jotai';
import Cookies from 'js-cookie';

import { apiClient } from '@/store/api';
import { currentUserId } from '@/store/userId';

import { UseMutationUploadFileVariables } from '@/types/biodata';

export const useFotoProfile = () => {
	const idUser = useAtomValue(currentUserId);

	return useMutation(async (variables: UseMutationUploadFileVariables) => {
		const { ParentLink_Category, ParentLink_RecID, file, RecId } = variables;

		const fd = new FormData();

		fd.append('ParentLink_Category', ParentLink_Category);
		fd.append('ParentLink_RecID', ParentLink_RecID);
		fd.append('RecId', RecId);
		fd.append('fileAvatar', file);

		return apiClient.patch<AxiosResponse<object>, FormData>(
			`/api/biodata/${idUser}`,
			fd,
			{
				headers: {
					Authorization: 'bearer ' + Cookies.get('pmp-token'),
				},
			}
		);
	});
};
