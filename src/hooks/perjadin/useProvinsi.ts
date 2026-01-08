import { useQuery } from '@tanstack/react-query';
import Parse from 'parse';

export const useProvinsi = () => {
	return useQuery(['Provinsi'], async () => {
		const Provinsi = Parse.Object.extend('Provinsi');
		const query = new Parse.Query(Provinsi);
		const result = await query.find();
		return result.map((object) => object.toJSON());
	});
};
