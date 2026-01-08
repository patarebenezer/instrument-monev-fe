import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { openDB } from 'idb';
import { useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useDebounce } from 'react-use';

import { fetchDataFromGCSAndStoreInIDB } from '@/hooks/newModel/useGetUserInstrument';

import { apiImonev } from '@/store/api';
import { pathReference } from '@/store/intrument/newModelInstrument';

type ParametersType = {
	url: string;
	debouncedPOKJA: string;
	no_registrasi_pokja: string;
	instrumentId: string | string[] | undefined;
	reference: {
		id: number;
		isKey: boolean;
		question_text: string;
		unique_params: string;
		question_number: number;
		column_reference: string;
	}[];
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

export const useMasterMadrasahByPokja = ({
	url,
	no_registrasi_pokja,
	instrumentId,
	reference,
}: ParametersType) => {
	const [pokjaValue, setPokjaValue] = useState<string>('');
	const [debouncedValue, setDebouncedValue] = useState('');
	const [pathReferenceValue, _setPathReferenceFile] = useAtom(pathReference);

	const [isReady, cancel] = useDebounce(
		() => {
			if (no_registrasi_pokja?.length === 0) {
				cancel();
			}
			setDebouncedValue(no_registrasi_pokja);
		},
		2000,
		[no_registrasi_pokja]
	);

	useEffect(() => {
		if (debouncedValue && isReady()) {
			setPokjaValue(debouncedValue);
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [debouncedValue, isReady()]);

	// eslint-disable-next-line sonarjs/cognitive-complexity
	return useQuery(['dataMadrasahPokja', url, pokjaValue], async () => {
		if (
			!!instrumentId &&
			['IM03', 'IM04', 'IM07'].includes(instrumentId?.toString())
		) {
			const response = await apiImonev.get(`/api/v1/nsm-bimtek/${pokjaValue}`);
			return response.data.data;
		} else if (
			!!instrumentId &&
			['IM02', 'IM08'].includes(instrumentId?.toString())
		) {
			const response = await apiImonev.get(`/api/v1/nsm-bkba/${pokjaValue}`);
			return response.data.data;
		} else if (
			!!instrumentId &&
			['IE01', 'IM01', 'IM05', 'IM06', 'IM09'].includes(
				instrumentId?.toString()
			)
		) {
			const response = await axios.get(`${url}?search=${pokjaValue}`);
			return response.data.data;
		} else {
			const database = await openDB('my-database', 1, {
				upgrade(database) {
					database.createObjectStore('data');
				},
			});

			const transaction = database.transaction('data');
			const objectStore = transaction.objectStore('data');
			const data = (await objectStore.get(
				`reference${instrumentId}`
			)) as FlagingAutomate[];
			let returnData: FlagingAutomate[] = [];
			const filterParameter = reference?.filter(
				(item) => item.isKey === true
			)[0].column_reference as string | number;

			if (!!instrumentId && data === undefined) {
				await fetchDataFromGCSAndStoreInIDB(
					instrumentId?.toString(),
					pathReferenceValue
				);
			} else {
				returnData = data.filter(
					(data: { [x: string]: string | string[] | number }) =>
						data[filterParameter].toString()?.includes(pokjaValue)
				);
			}
			if (instrumentId && pokjaValue.length > 3) {
				return returnData;
			}
		}
	});
};
