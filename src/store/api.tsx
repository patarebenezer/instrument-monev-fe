import axios from 'axios';

const configurations = {
	PMP_API_DOMAIN: process.env.NEXT_PUBLIC_PMP_API_URL,
	AMAN_API_DOMAIN: process.env.NEXT_PUBLIC_AMAN_API_URL,
	AMAN_IMONEV_DOMAIN: process.env.NEXT_PUBLIC_IMONEV_API_URL,
	PARSE_SERVER_URL: process.env.NEXT_PUBLIC_AMAN_PARSE_URL,
	PARSE_APPLICATION_ID: process.env.NEXT_PUBLIC_APPLICATION_ID,
	PARSE_REST_API_KEY: process.env.NEXT_PUBLIC_JAVASCRIPT_KEY,
};

export const apiClient = axios.create({
	baseURL: configurations.PMP_API_DOMAIN,
});

export const apiAman = axios.create({
	baseURL: configurations.AMAN_API_DOMAIN,
});

export const apiImonev = axios.create({
	baseURL: configurations.AMAN_IMONEV_DOMAIN,
});

export const apiParse = axios.create({
	baseURL: configurations.PARSE_SERVER_URL,
	headers: {
		'X-Parse-Application-Id': configurations.PARSE_APPLICATION_ID,
		'X-Parse-REST-API-Key': configurations.PARSE_REST_API_KEY,
	},
});
// note upload doc
// https://storage.googleapis.com/aman-madrasah/public/uploads/npwp_path/npwp_path_01-01-2022_61cf388ab9526.jpeg
