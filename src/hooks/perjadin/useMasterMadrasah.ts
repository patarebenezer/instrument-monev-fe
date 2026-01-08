import { useQuery } from '@tanstack/react-query';
import Parse from 'parse';

export const useMasterMadrasah = ({
	searchMadrasah,
}: {
	searchMadrasah: string;
}) => {
	return useQuery(['MasterMadrasah', searchMadrasah], async () => {
		const MasterMadrasah = Parse.Object.extend('MasterMadrasah');
		const query = new Parse.Query(MasterMadrasah);
		query.matches('nama', new RegExp(searchMadrasah, 'i'));
		const result = await query.find();
		return result.map((object) => ({
			objectId: object.id,
			createdAt: object.createdAt.toISOString(),
			updatedAt: object.updatedAt.toISOString(),
			nama: object.get('nama'),
			nsm: object.get('nsm'),
			alamat: object.get('alamat'),
		}));
	});
};
