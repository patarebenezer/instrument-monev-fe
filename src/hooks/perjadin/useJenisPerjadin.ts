import { useQuery } from '@tanstack/react-query';
import Parse from 'parse';

export const useJenisPerjadin = () => {
	return useQuery(['JenisPerjadin'], async () => {
		const JenisPerjadin = Parse.Object.extend('JenisPerjadin');
		const query = new Parse.Query(JenisPerjadin);
		const result = await query.find();
		return result.map((object) => object.toJSON());
	});
};
