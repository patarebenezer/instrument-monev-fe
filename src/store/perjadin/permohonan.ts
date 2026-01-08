import { atom } from 'jotai';

import {
	formNewPermohonanSchemaType,
	queryFilterTokenType,
	queryParametersDashboardType,
	queryParametersPermohonanSchemaType,
} from '@/zodSchemas/perjadin/permohonan';

export const queryFilterToken = atom<queryFilterTokenType>({
	search: '',
	sort: { value: 'asc', label: 'A-Z Terbaru' },
});

export const queryParametersPermohonanAtom =
	atom<queryParametersPermohonanSchemaType>({
		search: '',
		jenisProgram: [],
		status: [],
		jenisInstrument: [],
		regionInstrument: [],
		classInstrument: [],
		sort: { value: 'asc', label: 'A-Z Terbaru' },
		page: 0,
		perPage: 5,
	});

export const queryParametersFilterDashboard =
	atom<queryParametersDashboardType>({
		jenisInstrument: { value: '', label: '' },
		regionInstrument: { value: '', label: '' },
		classInstrument: [],
	});

export const formNewPermohonaAtom = atom<formNewPermohonanSchemaType>({
	provinsiKedudukan: null,
	kabupatenKotaKedudukan: null,
	kecamatanKedudukan: null,
	provinsiTujuan: null,
	kabupatenKotaTujuan: null,
	kecamatanTujuan: null,
	optionsProvinsi: null,
	jenisProgram: null,
	jenisPerjadin: null,
	tanggalPerjadinSehari: {
		tanggal: new Date(),
		jamMulai: '',
		jamSelesai: '',
	},
	tanggalPerjadinMenginap: {
		mulai: new Date(),
		akhir: new Date(),
	},
	sasaranPerjadin: null,
	madrasah: [],
	statusPerjadin: null,
	pelaku: '',
});
