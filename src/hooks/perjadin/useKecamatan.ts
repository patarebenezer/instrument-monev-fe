import Parse from 'parse';

export const getKecamatanByKabupaten = async ({
	kabupatenId,
}: {
	kabupatenId: string;
}) => {
	const Kecamatan = Parse.Object.extend('Kecamatan');
	const query = new Parse.Query(Kecamatan);
	query.equalTo('kabupaten', kabupatenId);
	const result = await query.find();
	return result.map((object) => object.toJSON());
};
