import axios from 'axios';
import Cookies from 'js-cookie';

export const checkNsm = async (nsm: string, kode: string) => {
	const token = Cookies.get('monev-token');
	const nik = Cookies.get('pmp-token');
	const response = await axios.post(
		`${process.env.NEXT_PUBLIC_IMONEV_API_URL}/api/v1/status/kuisioner/${nsm}`,
		{
			nik,
			kode_kuisioner: kode,
		},
		{
			headers: {
				Authorization: `Bearer ${token}`,
			},
		}
	);

	return response.data;
};
