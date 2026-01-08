import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { openDB } from 'idb';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import Cookies from 'js-cookie';
import * as XLSX from 'xlsx';

import { apiImonev } from '@/store/api';
import {
	GlobalInstrumentType,
	InstrumentNewModel,
	kodeKuisionerSelected,
	listNewModelInstrument,
	listReference,
	pathReference,
} from '@/store/intrument/newModelInstrument';

export type ResponseInstrumentUser = {
	status: number;
	message: string;
	data: GlobalInstrumentType;
};

export const fetchDataFromGCSAndStoreInIDB = async (
	kodeKuisioner: string,
	path: string
) => {
	const database = await openDB('my-database', 1, {
		upgrade(database) {
			database.createObjectStore('data');
		},
	});

	const idbKey = `reference${kodeKuisioner}`;

	// Check if the data is already in IndexedDB
	const existingData = await database.get('data', idbKey);
	if (!existingData) {
		try {
			// Fetch data from Google API
			const response = await axios.get(path, {
				responseType: 'blob',
			});

			// Process the blob into JSON data
			const workbook = XLSX.read(await response.data.arrayBuffer(), {
				type: 'array',
			});
			const sheetName = workbook.SheetNames[0];
			const sheet = workbook.Sheets[sheetName];
			const jsonData = XLSX.utils.sheet_to_json(sheet);

			// Store JSON data in IndexedDB
			await database.put('data', jsonData, idbKey);
		} catch (error) {
			console.error('Error fetching or processing data:', error);
		}
	}
};

const useGetUserInstrument = () => {
	const [, setListData] = useAtom(listNewModelInstrument);
	const kodeKuisioner = useAtomValue(kodeKuisionerSelected);
	const setPathReferenceFile = useSetAtom(pathReference);
	const [_listDataReference, _setDataListReference] = useAtom(listReference);

	return useQuery(
		[kodeKuisioner],
		async (): Promise<InstrumentNewModel[]> => {
			setPathReferenceFile('');

			return await apiImonev
				.get(`/api/v1/automate_instrument/${kodeKuisioner}`, {
					headers: {
						Authorization: 'Bearer ' + Cookies.get('monev-token'),
					},
				})
				.then(async (response) => {
					const result = response.data as ResponseInstrumentUser;
					if (
						!!result.data?.reference?.path_reference_file &&
						result.data?.reference?.path_reference_file.length > 0
					) {
						setPathReferenceFile(result.data.reference.path_reference_file);

						await fetchDataFromGCSAndStoreInIDB(
							kodeKuisioner,
							result.data.reference.path_reference_file
						);

						setListData([response.data?.data?.instrument]);
						return response.data?.data?.instrument;
					} else {
						setListData([response.data?.data?.instrument]);
						return response.data?.data?.instrument;
					}
				});
		},
		{ enabled: false }
	);
};

export default useGetUserInstrument;
