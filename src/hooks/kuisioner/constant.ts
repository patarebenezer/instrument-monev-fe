type DataKuisionerType = {
	id: string;
	component: number;
	title: string;
	kodeImonev: number;
	isUseNSM: string;
	formId?: string;
};

export const dataKuisionerMapping: DataKuisionerType[] = [
	{
		id: 'IM01',
		component: 1,
		title: 'Monitoring Pendampingan Penerapan EDM dan eRKAM',
		kodeImonev: 1,
		isUseNSM: 'true',
		formId:
			process.env.DEPLOYMENT_ENVIRONMENT === 'DEVELOPMENT'
				? process.env.NEXT_PUBLIC_JOTFORM_KUESIONER_MONITORING_KEGIATAN_ID
				: process.env.NEXT_PUBLIC_JOTFORM_IM01,
	},
	{
		id: 'IM02',
		component: 1,
		title: 'Monitoring Visitasi dan Verifikasi Madrasah Calon Penerima BKBA',
		kodeImonev: 3,
		isUseNSM: 'true',
		formId:
			process.env.DEPLOYMENT_ENVIRONMENT === 'DEVELOPMENT'
				? process.env.NEXT_PUBLIC_JOTFORM_KUESIONER_MONITORING_KEGIATAN_ID2
				: process.env.NEXT_PUBLIC_JOTFORM_IM02,
	},
	{
		id: 'IM08',
		component: 1,
		title: 'Monitoring Kegiatan Pemanfaatan BKBA',
		kodeImonev: 9,
		isUseNSM: 'true',
		formId:
			process.env.DEPLOYMENT_ENVIRONMENT === 'DEVELOPMENT'
				? process.env
						.NEXT_PUBLIC_JOTFORM_KUESIONER_MONITORING_PEMANFATAAN_BIMTEK
				: process.env.NEXT_PUBLIC_JOTFORM_IM08,
	},
	{
		id: 'IM05',
		component: 2,
		title: 'Monitoring Kegiatan Pelaksanaan AKMI',
		kodeImonev: 6,
		isUseNSM: 'true',
		formId:
			process.env.DEPLOYMENT_ENVIRONMENT === 'DEVELOPMENT'
				? process.env.NEXT_PUBLIC_JOTFORM_KUESIONER_MONITORING_PELAKSANAAN_AKMI
				: process.env.NEXT_PUBLIC_JOTFORM_IM05,
	},
	{
		id: 'IM09',
		component: 2,
		title: 'Monitoring Kegiatan Tindak Lanjut AKMI',
		kodeImonev: 10,
		isUseNSM: 'true',
		formId:
			process.env.DEPLOYMENT_ENVIRONMENT === 'DEVELOPMENT'
				? process.env
						.NEXT_PUBLIC_JOTFORM_KUESIONER_MONITORING_TINDAK_LANJUT_AKMI
				: process.env.NEXT_PUBLIC_JOTFORM_IM09,
	},
	{
		id: 'IM03',
		component: 3,
		title: 'Monitoring Kegiatan BIMTEK / Pelatihan yang Diselenggarakan LSP',
		kodeImonev: 4,
		isUseNSM: '',
		formId:
			process.env.DEPLOYMENT_ENVIRONMENT === 'DEVELOPMENT'
				? process.env.NEXT_PUBLIC_JOTFORM_KUESIONER_MONITORING_BIMTEK_LSP
				: process.env.NEXT_PUBLIC_JOTFORM_IM03,
	},
	{
		id: 'IM04',
		component: 3,
		title:
			'Monitoring Kegiatan BIMTEK / Pelatihan yang Diselenggarakan Swakelola',
		kodeImonev: 5,
		isUseNSM: '',
		formId:
			process.env.DEPLOYMENT_ENVIRONMENT === 'DEVELOPMENT'
				? process.env.NEXT_PUBLIC_JOTFORM_KUESIONER_MONITORING_BIMTEK_SWAKELOLA
				: process.env.NEXT_PUBLIC_JOTFORM_IM04,
	},
	{
		id: 'IM07',
		component: 3,
		title: 'Monitoring Kegiatan BIMTEK Pokja PKB Guru dan Tendik',
		kodeImonev: 8,
		isUseNSM: '',
		formId:
			process.env.DEPLOYMENT_ENVIRONMENT === 'DEVELOPMENT'
				? process.env.NEXT_PUBLIC_JOTFORM_KUESIONER_MONITORING_POKJA
				: process.env.NEXT_PUBLIC_JOTFORM_IM07,
	},
	{
		id: 'IM06',
		component: 4,
		title:
			'Monitoring Kegiatan Updating Data EMIS di Madrasah Oleh User Champion EMIS',
		kodeImonev: 7,
		isUseNSM: 'true',
		formId:
			process.env.DEPLOYMENT_ENVIRONMENT === 'DEVELOPMENT'
				? process.env.NEXT_PUBLIC_JOTFORM_KUESIONER_MONITORING_UPDATING_EMIS
				: process.env.NEXT_PUBLIC_JOTFORM_IM06,
	},
];
