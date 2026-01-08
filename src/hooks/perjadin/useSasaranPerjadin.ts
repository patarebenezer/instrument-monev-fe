import Parse from 'parse';

import { madrasahSchemaType } from '@/zodSchemas/perjadin/permohonan';
const postData = async (
	dataMadrasah: madrasahSchemaType[],
	idPerjadin: string
) => {
	try {
		const SasaranPerjadin = Parse.Object.extend('SasaranPerjadin');
		const newObjects = dataMadrasah?.map((data: madrasahSchemaType) => {
			const newObject = new SasaranPerjadin();
			newObject.set('nama', data.nama);
			newObject.set('nsm', data.nsm);
			newObject.set('alamat', data.alamat);
			newObject.set('jenis', 'Madrasah');
			newObject.set('class_name', 'MasterMadrasah');
			newObject.set('class_id', data.objectId);
			newObject.set('perjadin', {
				__type: 'Pointer',
				className: 'Perjadin',
				objectId: idPerjadin,
			});
			return newObject.save();
		});
		const results = await Promise.all(newObjects);

		return results.map((result) => result.toJSON());
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (error: any) {
		throw new Error(error.message);
	}
};

export const postSasaranPerjadin = (
	dataMadrasah: madrasahSchemaType[],
	idPerjadin: string
) => {
	return postData(dataMadrasah, idPerjadin);
};
