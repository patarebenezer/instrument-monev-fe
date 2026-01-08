import { useMutation } from '@tanstack/react-query';
import Parse from 'parse';

import { formNewPermohonanSchemaType } from '@/zodSchemas/perjadin/permohonan';

const postData = async (data: formNewPermohonanSchemaType) => {
	const Perjadin = Parse.Object.extend('Perjadin');
	const JenisProgram = Parse.Object.extend('JenisProgram');
	const JenisPerjadin = Parse.Object.extend('JenisPerjadin');
	const StatusPerjadin = Parse.Object.extend('StatusPerjadin');
	const User = Parse.Object.extend('User');
	const Provinsi = Parse.Object.extend('Provinsi');
	const Kabupaten = Parse.Object.extend('Kabupaten');
	const Kecamatan = Parse.Object.extend('Kecamatan');

	const jenisProgram = new JenisProgram();
	const jenisPerjadin = new JenisPerjadin();
	const statusPerjadin = new StatusPerjadin();
	const pelaku = new User();
	const provinsiAsal = new Provinsi();
	const provinsiTujuan = new Provinsi();
	const kabupatenAsal = new Kabupaten();
	const kabupatenTujuan = new Kabupaten();
	const kecamatanAsal = new Kecamatan();
	const kecamatanTujuan = new Kecamatan();

	jenisProgram.id = data?.jenisProgram?.value;
	jenisPerjadin.id = data?.jenisPerjadin?.value;
	statusPerjadin.id = data?.statusPerjadin?.value;
	pelaku.id = data?.pelaku;
	provinsiAsal.id = data?.provinsiKedudukan?.value;
	provinsiTujuan.id = data?.provinsiTujuan?.value;
	kabupatenAsal.id = data?.kabupatenKotaKedudukan?.value;
	kabupatenTujuan.id = data.kabupatenKotaTujuan?.value;
	kecamatanAsal.id = data?.kecamatanKedudukan?.value;
	kecamatanTujuan.id = data?.kecamatanTujuan?.value;

	const newData = new Perjadin();
	newData.set('jenis_program', jenisProgram);
	newData.set('status', statusPerjadin);
	newData.set('jenis_perjadin', jenisPerjadin);
	newData.set('pelaku', pelaku);
	newData.set('provinsi_asal', provinsiAsal);
	newData.set('kabupaten_asal', kabupatenAsal);
	newData.set('kecamatan_asal', kecamatanAsal);
	newData.set('provinsi_tujuan', provinsiTujuan);
	newData.set('kabupaten_tujuan', kabupatenAsal);
	newData.set('kecamatan_tujuan', kecamatanTujuan);

	const newTanggal = new Date(data.tanggalPerjadinSehari.tanggal).toISOString();
	const newJamMulai =
		newTanggal.slice(0, 11) + data.tanggalPerjadinSehari.jamMulai + ':00.000Z';
	const newJamSelesai =
		newTanggal.slice(0, 11) +
		data.tanggalPerjadinSehari.jamSelesai +
		':00.000Z';

	if (data?.jenisPerjadin?.label === 'Sehari') {
		newData.set('start_at', new Date(newJamMulai));
		newData.set('end_at', new Date(newJamSelesai));
	} else {
		newData.set('start_at', data?.tanggalPerjadinMenginap?.mulai);
		newData.set('end_at', data?.tanggalPerjadinMenginap?.akhir);
	}

	try {
		const result = await newData.save();
		return result.toJSON();
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (error: any) {
		throw new Error(error.message);
	}
};

export const usePostPerjadin = () => {
	return useMutation((formData: formNewPermohonanSchemaType) =>
		postData(formData)
	);
};
