import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import Parse from 'parse';

import { queryParametersPermohonanAtom } from '@/store/perjadin/permohonan';

export const useGetPerjadin = ({ offset }: { offset: number }) => {
	const queryParameters = useAtomValue(queryParametersPermohonanAtom);

	const { perPage, status, jenisProgram, sort, search } = queryParameters;
	const newStatus = status?.map((item) => item.value);
	const newJenisProgram = jenisProgram?.map((item) => item.value);
	return useQuery(['Perjadin'], async () => {
		const Perjadin = Parse.Object.extend('Perjadin');
		const query = new Parse.Query(Perjadin);

		if (search?.length) {
			query.matches('objectId', new RegExp(search, 'i'));
		}
		if (newStatus?.length) {
			query.containedIn('status', newStatus);
		}
		if (newJenisProgram?.length) {
			query.containedIn('jenis_program', newJenisProgram);
		}
		if (sort?.value === 'asc') {
			query.descending('createdAt');
		}

		if (sort?.value === 'desc') {
			query.ascending('createdAt');
		}

		query.skip(offset);
		query.limit(perPage);
		const result = await query.find();
		const totalData = await query.count();
		return { data: result.map((object) => object.toJSON()), totalData };
	});
};
