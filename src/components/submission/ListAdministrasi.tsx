/* eslint-disable sonarjs/cognitive-complexity */
import {
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
} from '@chakra-ui/react';
import { Select, SingleValue } from 'chakra-react-select';
import { useAtom, useSetAtom } from 'jotai';
import { Dispatch, SetStateAction, useEffect, useId, useState } from 'react';

import styles from '@/components/ts-form/form.module.css';

import { ListDataKegiatanBimtek } from '@/components/submission/Constants';
import ListDataPokja from '@/components/submission/ListDataPokja';
import { CustomSelectOption } from '@/components/ts-form/Select';
import { SelectFieldProps } from '@/components/ts-form/Select/Select';

import { apiAman } from '@/store/api';
import {
	areaSelectedAtom,
	kabupatenMonitoring,
	provinsiMonitoring,
} from '@/store/instrument';
import { listProvinsi } from '@/store/provinsi';

export type OptionType = {
	label?: string;
	value?: string;
};

type Administation = {
	id: number;
	nama_provinsi?: string;
	nama_kecamatan?: string;
	nama_kabupaten: string;
	nama_ibukota: string;
};

interface Props extends SelectFieldProps {
	isPokja: boolean;
	setIsDisabledIdImonev: Dispatch<SetStateAction<boolean>>;
}

/**
 * List injection data administration
 * @author Adi Nugraha
 *
 * @param {Props} props
 */

const ListAdministasi = (props: Props) => {
	const [isProvinsi, setIsProvinsi] = useState<string>('');

	const [isRegency, setIsRegency] = useState<string>('');
	const [regencyOption, setRegencyOption] = useState<CustomSelectOption[]>([
		{ label: '', value: '' },
	]);

	const { label, isPokja, setIsDisabledIdImonev } = props;

	const [listItemProvinsi, setListItemProvinsi] = useAtom(listProvinsi);
	const [initProvinsi, setProvinsiMonitoring] = useAtom(provinsiMonitoring);
	const [initKabupaten, setKabupatenMonitoring] = useAtom(kabupatenMonitoring);

	const setAreaSelected = useSetAtom(areaSelectedAtom);

	const [namaKegiatan, setNamaKegiatan] = useState<string | undefined>('');
	const [idImonev, setIdImonev] = useState<string | undefined>('');
	const [isLabelProvinsi, setIsLabelProvinsi] = useState<string | undefined>(
		initProvinsi?.name
	);
	const [isLabelRegency, setIsLabelRegency] = useState<string | undefined>(
		initKabupaten?.name
	);

	const randomId = useId();

	useEffect(() => {
		setIsProvinsi(initProvinsi?.provinceCode ?? '');
		if (
			listItemProvinsi === undefined ||
			listItemProvinsi === null ||
			!listItemProvinsi
		) {
			apiAman
				.get(`/api/provinsi/`, {
					headers: {
						'Content-Type': 'application/json',
					},
					withCredentials: false,
				})
				.then((result) => {
					const { data } = result;
					setListItemProvinsi(
						data?.data?.map((element: Administation) => {
							return {
								value: element?.id?.toString(),
								label: element?.nama_provinsi,
							};
						})
					);
				});
		}
		if (isProvinsi.length === 0) {
			setRegencyOption([
				{
					value: '',
					label: '',
				},
			]);
		} else {
			apiAman
				.get(`/api/provinsi/${isProvinsi}/kabupaten`, {
					withCredentials: false,
				})
				.then((result) => {
					const { data } = result;

					setRegencyOption(
						data?.data?.map((element: Administation) => {
							return {
								value: element?.id?.toString(),
								label: element?.nama_kabupaten,
							};
						})
					);

					if (data?.next_page_url?.length > 0) {
						apiAman
							.get(`/api/provinsi/${isProvinsi}/kabupaten?page=2`, {
								withCredentials: false,
							})
							.then((result) => {
								const { data: data2 } = result;

								const page2 = data2?.data?.map((element: Administation) => {
									return {
										value: element?.id?.toString(),
										label: element?.nama_kabupaten,
									};
								});
								setRegencyOption((previous: CustomSelectOption[]) => [
									...previous,
									...page2,
								]);

								if (data2?.next_page_url?.length > 0) {
									apiAman
										.get(`/api/provinsi/${isProvinsi}/kabupaten?page=3`, {
											withCredentials: false,
										})
										.then((result) => {
											const { data: data3 } = result;

											const page3 = data3?.data?.map(
												(element: Administation) => {
													return {
														value: element?.id?.toString(),
														label: element?.nama_kabupaten,
													};
												}
											);
											setRegencyOption((previous: CustomSelectOption[]) => [
												...previous,
												...page3,
											]);

											return data3?.data?.map((element: Administation) => {
												return {
													value: element?.id?.toString(),
													label: element?.nama_kabupaten,
												};
											});
										});
								} else {
									return data2?.data?.map((element: Administation) => {
										return {
											value: element?.id?.toString(),
											label: element?.nama_kabupaten,
										};
									});
								}
							});
					} else {
						return data?.data?.map((element: Administation) => {
							return {
								value: element?.id?.toString(),
								label: element?.nama_kabupaten,
							};
						});
					}
				});
			setProvinsiMonitoring({
				name: isLabelProvinsi,
				provinceCode: isProvinsi,
			});

			setKabupatenMonitoring({
				name: isLabelRegency,
				regencyCode: isRegency,
			});

			setAreaSelected({
				provinsi_pelatihan: isLabelProvinsi ?? '',
				kota_pelatihan: isLabelRegency ?? '',
				provinsi_id: isProvinsi,
				kabupaten_id: isRegency,
				nama_kegiatan: namaKegiatan ?? '',
				id_imonev: idImonev ?? '',
			});
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [
		isProvinsi,
		isRegency,
		isLabelProvinsi,
		isLabelRegency,
		namaKegiatan,
		idImonev,
	]);

	return (
		<Flex w="full" flex={1}>
			{isPokja === true ? (
				<ListDataPokja label="Pilih Jenis Pokja" />
			) : (
				<FormControl py={1}>
					<Flex w="full" flex={1} flexDir="column">
						<FormLabel>Jenis Pelatihan</FormLabel>
						<Select
							instanceId={randomId + 'profince'}
							className={styles.select__}
							inputId={randomId + 'profince'}
							name={label.trim()}
							value={{
								label: namaKegiatan,
								value: idImonev,
							}}
							useBasicStyles
							onChange={(newValue: SingleValue<object | OptionType>) => {
								if (newValue !== null) {
									const value = (newValue as OptionType).value;
									const label = (newValue as OptionType).label;

									setNamaKegiatan(label);
									setIdImonev(value);
								}
							}}
							placeholder="pilih salah satu"
							options={ListDataKegiatanBimtek.map((data) => {
								return {
									label: data.Nama,
									value: data.IdImonev,
								};
							})}
							isMulti={false}
						/>
					</Flex>
					<Flex
						w="full"
						flexDir={['column', 'column', 'row', 'row']}
						flex={1}
						gap={[2, 2, 4, 4]}
					>
						<Flex w={['100%', '100%', '50%', '50%']} flexDir="column" flex={1}>
							<FormLabel>{label}</FormLabel>
							<Select
								instanceId={randomId + 'profince'}
								className={styles.select__}
								inputId={randomId + 'profince'}
								name={label.trim()}
								value={{
									label: initProvinsi?.name,
									value: initProvinsi?.provinceCode,
								}}
								useBasicStyles
								onChange={(newValue: SingleValue<object | OptionType>) => {
									if (newValue !== null) {
										setIsDisabledIdImonev(false);
										const value = (newValue as OptionType).value;
										const label = (newValue as OptionType).label;
										setProvinsiMonitoring({
											provinceCode: value ?? '',
											name: label,
										});
										setIsLabelProvinsi(label);
										setIsProvinsi(value ?? '');
									}
								}}
								placeholder="pilih salah satu"
								options={listItemProvinsi ?? [{ label: '', value: '' }]}
								isMulti={false}
							/>
						</Flex>
						<Flex w={['100%', '100%', '50%', '50%']} flexDir="column" flex={1}>
							{isProvinsi.length > 0 && (
								<>
									<FormLabel>Kabupaten</FormLabel>
									<Select
										instanceId={randomId + 'regency'}
										className={styles.select__}
										inputId={randomId + 'regency'}
										name={label.trim()}
										value={{
											label: initKabupaten?.name,
											value: initKabupaten?.regencyCode,
										}}
										useBasicStyles
										onChange={(newValue: SingleValue<object | OptionType>) => {
											if (newValue !== null) {
												const value = (newValue as OptionType).value;
												const label = (newValue as OptionType).label;
												setIsLabelRegency(label);
												setIsRegency(value ?? '');
												setKabupatenMonitoring({
													regencyCode: value ?? '',
													name: label,
												});
											}
										}}
										placeholder="pilih salah satu"
										options={regencyOption}
										isMulti={false}
									/>
								</>
							)}
						</Flex>
					</Flex>
					<FormErrorMessage>Pilih area monitoring</FormErrorMessage>
				</FormControl>
			)}
		</Flex>
	);
};

export default ListAdministasi;
