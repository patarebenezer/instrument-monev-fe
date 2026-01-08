/* eslint-disable @typescript-eslint/no-unused-vars */
import { Box, Flex, FormControl, FormLabel, Input } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import React, { useEffect, useId, useState } from 'react';

import { apiImonev } from '@/store/api';
import { pokjaSelectedAtom } from '@/store/instrument';

interface AdmPokja {
	provinsi: string;
	kabupaten: string;
}

type Props = {
	label: string;
};

/**
 * Flaging data POKJA
 *
 * @return {*}
 */

const ListDataPokja = (props: Props) => {
	const { label } = props;
	const randomId = useId();

	const [pokjaSearch, setPokjaSearch] = useAtom(pokjaSelectedAtom);
	const [admPokja, setAdmPokja] = useState<AdmPokja[] | undefined>(undefined);

	useEffect(() => {
		if (admPokja === undefined) {
			apiImonev.get('/api/v1/list-pokja').then((response) => {
				const result = response.data?.data as AdmPokja[];
				setAdmPokja(result);
			});
		}

		// eslint-disable-next-line unicorn/empty-brace-spaces
		return () => {};
	}, [admPokja]);

	return (
		<Box display="flex" w="full" flexDir="column">
			<Box
				display="flex"
				w="full"
				flexDir={['column', 'column', 'row', 'row']}
				gap={[2, 2, 4, 4]}
			>
				{/* <FormControl py={1} isRequired>
					<Flex
						w="full"
						flexDir={['column', 'column', 'row', 'row']}
						flex={1}
						gap={[2, 2, 4, 4]}
					>
						<Flex w={['100%', '100%', '50%', '50%']} flexDir="column" flex={1}>
							<FormLabel aria-required="true">{label}</FormLabel>
							<Select
								instanceId={randomId + 'profince'}
								inputId={randomId + 'profince'}
								name={label.trim()}
								value={
									{
										label: pokjaSearch.kelompok_kerja,
										value: pokjaSearch.kelompok_kerja,
									} ?? { label: '', value: '' }
								}
								useBasicStyles
								onChange={(newValue: SingleValue<object | OptionType>) => {
									if (newValue !== null) {
										const value = (newValue as OptionType).value;
										setPokjaSearch({
											...pokjaSearch,
											kelompok_kerja: value ?? '',
										});
									}
								}}
								placeholder="Pilih jenis POKJA"
								options={[
									{ label: 'MGMP', value: 'MGMP' },
									{ label: 'MGBK', value: 'MGBK' },
									{ label: 'KKG', value: 'KKG' },
									{ label: 'KKM', value: 'KKM' },
									{ label: 'POKJAWAS', value: 'POKJAWAS' },
								]}
								isMulti={false}
							/>
						</Flex>
					</Flex>
				</FormControl>
				<FormControl py={1}>
					<Flex
						w="full"
						flexDir={['column', 'column', 'row', 'row']}
						flex={1}
						gap={[2, 2, 4, 4]}
					>
						<Flex w={['100%', '100%', '50%', '50%']} flexDir="column" flex={1}>
							<FormLabel aria-required="true">Pilih Jenjang</FormLabel>
							<Select
								instanceId={randomId + 'profince'}
								inputId={randomId + 'profince'}
								name={label.trim()}
								value={
									{
										label: pokjaSearch.jenjang,
										value: pokjaSearch.jenjang,
									} ?? { label: '', value: '' }
								}
								useBasicStyles
								onChange={(newValue: SingleValue<object | OptionType>) => {
									if (newValue !== null) {
										const value = (newValue as OptionType).value;
										setPokjaSearch({
											...pokjaSearch,
											jenjang: value ?? '',
										});
									}
								}}
								placeholder="Pilih jenjang"
								options={[
									{ label: 'MI', value: 'MI' },
									{ label: 'MA', value: 'MA' },
									{ label: 'MTS', value: 'MTS' },
								]}
								isMulti={false}
							/>
						</Flex>
					</Flex>
				</FormControl>
				<FormControl py={1} isRequired>
					<Flex
						w="full"
						flexDir={['column', 'column', 'row', 'row']}
						flex={1}
						gap={[2, 2, 4, 4]}
					>
						<Flex w={['100%', '100%', '50%', '50%']} flexDir="column" flex={1}>
							<FormLabel aria-required="true">Pilih Mata Pelajaran</FormLabel>
							<Select
								instanceId={randomId + 'profince'}
								inputId={randomId + 'profince'}
								name={label.trim()}
								value={
									{
										label: pokjaSearch.mata_pelajaran,
										value: pokjaSearch.mata_pelajaran,
									} ?? { label: '', value: '' }
								}
								useBasicStyles
								onChange={(newValue: SingleValue<object | OptionType>) => {
									if (newValue !== null) {
										const value = (newValue as OptionType).value;
										setPokjaSearch({
											...pokjaSearch,
											mata_pelajaran: value ?? '',
										});
									}
								}}
								placeholder="Pilih mata pelajaran"
								options={[
									{ label: 'Ekonomi', value: 'Ekonomi' },
									{ label: 'Biologi', value: 'Biologi' },
									{ label: 'Matematika', value: 'Matematika' },
									{ label: 'Fisika', value: 'Fisika' },
									{ label: 'Kimia', value: 'Kimia' },
									{ label: 'IPA', value: 'IPA' },
									{
										label: 'Bimbingan dan Konseling',
										value: 'Bimbingan dan Konseling',
									},
									{ label: 'Bahasa Indonesia', value: 'Bahasa Indonesia' },
									{ label: 'Bahasa Inggris', value: 'Bahasa Inggris' },
									{ label: 'Kepala Madrasah', value: 'Kepala Madrasah' },
									{ label: 'Guru Kelas', value: 'Guru Kelas' },
									{ label: 'Pengawas Madrasah', value: 'Pengawas Madrasah' },
								]}
								isMulti={false}
							/>
						</Flex>
					</Flex>
				</FormControl> */}
				<FormControl py={1}>
					<Flex
						w="full"
						flexDir={['column', 'column', 'row', 'row']}
						flex={1}
						gap={[2, 2, 4, 4]}
					>
						<Flex w={['100%', '100%', '50%', '50%']} flexDir="column" flex={1}>
							<FormLabel aria-required="false">
								Nomor Registrasi Pokja
							</FormLabel>
							<Input
								name="ketua_pokja"
								placeholder="XXX-00-0000"
								value={pokjaSearch.no_registrasi_pokja ?? ''}
								onChange={(event) => {
									setPokjaSearch({
										...pokjaSearch,
										no_registrasi_pokja: event.target.value.toUpperCase() ?? '',
									});
								}}
							/>
						</Flex>
					</Flex>
				</FormControl>
			</Box>
			{/* <FormControl py={1} isRequired>
				<Flex
					w="full"
					flexDir={['column', 'column', 'row', 'row']}
					flex={1}
					gap={[2, 2, 4, 4]}
				>
					<Flex w={['100%', '100%', '50%', '50%']} flexDir="column" flex={1}>
						<FormLabel aria-required="true">
							Pilih Provinsi dan Kabupaten
						</FormLabel>
						<Select
							instanceId={randomId + 'profince-id'}
							inputId={randomId + 'profince-id'}
							name={label.trim()}
							value={
								{
									label: `${pokjaSearch.jawaban_identitas_pokja_4} - ${pokjaSearch.jawaban_identitas_pokja_5}`,
									value: pokjaSearch.jawaban_identitas_pokja_4,
								} ?? { label: 'Pilih provinsi dan kabupaten', value: '' }
							}
							useBasicStyles
							onChange={(newValue: SingleValue<object | OptionType>) => {
								if (newValue !== null) {
									const value = (newValue as OptionType).value
										?.toString()
										.split('-');
									if (value !== undefined) {
										setPokjaSearch({
											...pokjaSearch,
											jawaban_identitas_pokja_4: value[0] ?? '',
											jawaban_identitas_pokja_5: value[1] ?? '',
										});
									}
								}
							}}
							placeholder="Pilih provinsi dan kabupaten"
							defaultMenuIsOpen={true}
							options={
								admPokja?.length === 0
									? [{ label: 'Pilih provinsi dan kabupaten', value: '' }]
									: admPokja?.map((item) => {
											return {
												value: `${item.provinsi}-${item.kabupaten}`,
												label: `${item.provinsi}-${item.kabupaten}`,
											};
									  })
							}
							isMulti={false}
						/>
					</Flex>
				</Flex>
			</FormControl> */}
		</Box>
	);
};

export default ListDataPokja;
