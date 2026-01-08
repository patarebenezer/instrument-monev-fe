import { useQuery } from '@tanstack/react-query';
import Parse from 'parse';

export const useStatusPerjadin = () => {
	return useQuery(['StatusPerjadin'], async () => {
		const StatusPerjadin = Parse.Object.extend('StatusPerjadin');
		const query = new Parse.Query(StatusPerjadin);
		const result = await query.find();
		return result.map((object) => object.toJSON());
	});
};
