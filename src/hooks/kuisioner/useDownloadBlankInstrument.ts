import { apiImonev } from '@/store/api';

export async function getFileDownload(kode_kuisioner: string) {
	return await apiImonev
		.get(`/api/v1/intrument/${kode_kuisioner}`, {
			responseType: 'blob',
		})
		.then((response) => {
			window.open(URL.createObjectURL(response.data));
		});
}

export async function getFileDownloadJotform(kode_kuisioner: string) {
	try {
		const response = await apiImonev.get(
			`/api/v1/instrument/${kode_kuisioner}`
		);
		return window.open(response.data?.data, '_blank');
	} catch (error) {
		console.error('Error downloading file:', error);
	}
}
