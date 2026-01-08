import Parse from 'parse';

export const getKabupatenByProvinsi = async ({
	provinsiId,
}: {
	provinsiId: string;
}) => {
	const Kabupaten = Parse.Object.extend('Kabupaten');
	const query = new Parse.Query(Kabupaten);
	query.equalTo('provinsi', provinsiId);
	const result = await query.find();
	return result.map((object) => object.toJSON());
};
