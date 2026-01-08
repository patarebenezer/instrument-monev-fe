import axios, { AxiosResponse } from 'axios';

export async function generateSvgFromPngUrl(url: string) {
	const response: AxiosResponse<ArrayBuffer> = await axios.get(url, {
		responseType: 'arraybuffer',
	});

	const blob = new Blob([response.data], { type: 'image/png' });
	const imageUrl = URL.createObjectURL(blob);

	const image = new Image();
	image.src = imageUrl;

	await new Promise((resolve) => {
		image.addEventListener('load', resolve);
	});

	const canvas = document.createElement('canvas');
	canvas.width = image.width;
	canvas.height = image.height;

	const context = canvas.getContext('2d');
	context?.drawImage(image, 0, 0);

	return canvas.toDataURL('image/svg+xml');
}
