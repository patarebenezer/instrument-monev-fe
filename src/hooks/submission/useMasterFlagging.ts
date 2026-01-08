/* eslint-disable no-console */
import { useQuery } from '@tanstack/react-query';
import { openDB } from 'idb';
import { useEffect, useState } from 'react';
import { useDebounce } from 'react-use';

import { fetchDataFromGCSAndStoreInIDB } from '@/hooks/newModel/useGetUserInstrument';

import { ReferenceQuestionType } from '@/types/instrument';

type ParametersType = {
	search: string;
	instrumentId: string | string[] | undefined;
	pathFileReference: string;
	parameterReference?: ReferenceQuestionType[];
};

export type FlagingAutomate = {
	NSM?: string;
	NPSN?: number;
	'Nama Madrasah'?: string;
	Jenjang?: string;
	Status?: string;
	Alamat?: string;
	'Desa/Kelurahan'?: string;
	Kecamatan?: string;
	'Kabupaten/Kota'?: string;
	Provinsi?: string;
	Longitude?: string;
	Latitude?: string;
};

export const useMasterFlagging = ({
	search,
	instrumentId,
	pathFileReference,
	parameterReference,
}: ParametersType) => {
	const [searchValue, setSearchValue] = useState<string>('');
	const [debouncedValue, setDebouncedValue] = useState('');

	const [isReady, cancel] = useDebounce(
		() => {
			if (search.length === 0) {
				cancel();
			}
			setDebouncedValue(search);
		},
		2000,
		[search]
	);

	useEffect(() => {
		if (debouncedValue && isReady()) {
			setSearchValue(debouncedValue);
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [debouncedValue, isReady()]);

	// eslint-disable-next-line sonarjs/cognitive-complexity
	return useQuery(['dataFlaging', searchValue], async () => {
		const database = await openDB('my-database', 1, {
			upgrade(database) {
				database.createObjectStore('data');
			},
		});

		const transaction = database.transaction('data');
		const objectStore = transaction.objectStore('data');
		const data = await objectStore.get(`reference${instrumentId}`);

		let returnData = [];
		const filterParameter = parameterReference?.filter(
			(item) => item.isKey === true
		)[0].column_reference as string | number;

		if (!!instrumentId && data === undefined) {
			try {
				// Log the values being passed to the function

				// Call the function and await its result
				const result = await fetchDataFromGCSAndStoreInIDB(
					instrumentId?.toString(),
					pathFileReference
				);

				// Log the result of the function call
				console.log('Fetch result:', result);
			} catch (error) {
				// Log the error if something goes wrong
				console.error('Error fetching data:', error);
			}
		} else {
			returnData = data.filter(
				(data: { [x: string]: string | string[] | number }) =>
					data[filterParameter].toString()?.includes(searchValue)
			);
		}

		if (instrumentId && searchValue.length > 4) {
			return returnData;
		}
	});
};
