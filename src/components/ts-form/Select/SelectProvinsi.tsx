import {
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
	SimpleGrid,
} from '@chakra-ui/react';
import { useTsController } from '@ts-react/form';
import { Select, SingleValue } from 'chakra-react-select';
import { useAtom, useAtomValue } from 'jotai';
import { useEffect, useId, useState } from 'react';

import styles from '@/components/ts-form/form.module.css';

import { CustomSelectOption } from '@/components/ts-form/Select';
import { SelectFieldProps } from '@/components/ts-form/Select/Select';

import { apiAman } from '@/store/api';
import {
	kabupatenUser,
	kecamatanUser,
	listProvinsi,
	provinsiUser,
} from '@/store/provinsi';

export type OptionType = {
	label?: string;
	value?: string;
};

type Administation = {
	id: number;
	nama_kecamatan?: string;
	nama_kabupaten: string;
	nama_ibukota: string;
};

const SelectFieldProvinsi = (props: SelectFieldProps) => {
	const {
		field: { onChange, value },
		error,
	} = useTsController<OptionType>();

	const [provinceCode, setProvinceCode] = useState<string>(
		value?.value?.toString() ?? ''
	);

	const [regencyCode, setRegencyCode] = useState<string>('');

	const [regencyOption, setRegencyOption] = useState<CustomSelectOption[]>([
		{ label: '', value: '' },
	]);

	const [districtCode, setDistrictCode] = useState<string>('');
	const [districtOption, setDistrictOption] = useState<CustomSelectOption[]>([
		{ label: '', value: '' },
	]);

	const { label } = props;

	const listItemProvinsi = useAtomValue(listProvinsi);
	const [initProvinsi, setProvinsiUser] = useAtom(provinsiUser);
	const [initKabupaten, setKabupatenUser] = useAtom(kabupatenUser);
	const [initKecamatan, setKecamatanUser] = useAtom(kecamatanUser);

	const [isLabelProvinsi, setIsLabelProvinsi] = useState<string | undefined>(
		initProvinsi?.name
	);
	const [isLabelRegency, setIsLabelRegency] = useState<string | undefined>(
		initKabupaten?.name
	);
	const [isLabelDistrict, setIsLabelDistrict] = useState<string | undefined>(
		initKecamatan?.name
	);

	const randomId = useId();

	useEffect(() => {
		setProvinceCode(initProvinsi?.provinceCode ?? '');
		onChange({
			value: initProvinsi?.provinceCode,
			label: initProvinsi?.name,
		});

		if (provinceCode.length === 0) {
			setRegencyOption([
				{
					value: '',
					label: '',
				},
			]);
		} else {
			apiAman
				.get(`/api/provinsi/${provinceCode}/kabupaten`, {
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
							.get(`/api/provinsi/${provinceCode}/kabupaten?page=2`, {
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
										.get(`/api/provinsi/${provinceCode}/kabupaten?page=3`, {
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
			setProvinsiUser({
				name: isLabelProvinsi,
				provinceCode: provinceCode ?? '',
			});
			setKabupatenUser({
				name: isLabelRegency,
				regencyCode: regencyCode,
			});
			setKecamatanUser({
				name: isLabelDistrict,
				districtCode: districtCode,
			});
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isLabelProvinsi, provinceCode]);

	useEffect(() => {
		setRegencyCode(initKabupaten?.regencyCode ?? '');
		if (regencyCode.length === 0) {
			setDistrictOption([
				{
					value: '',
					label: '',
				},
			]);
		} else {
			apiAman
				.get(`/api/kabupaten/${regencyCode}/kecamatan`, {
					withCredentials: false,
				})
				.then((result) => {
					const { data } = result;

					setTimeout(() => {
						setDistrictOption(
							data?.data?.map((element: Administation) => {
								return {
									value: element?.id?.toString(),
									label: element?.nama_kecamatan,
								};
							})
						);
					}, 2000);
					return data?.data?.map((element: Administation) => {
						return {
							value: element?.id?.toString(),
							label: element?.nama_kecamatan,
						};
					});
				});
		}

		return () => {};
	}, [initKabupaten?.regencyCode, regencyCode]);

	return (
		<>
			<Flex w="full" flex={1}>
				<FormControl isInvalid={!!error} py={1}>
					<SimpleGrid w="full" columns={[1, 1, 3, 3]} gap={4}>
						<Flex flexDir="column" flex={1}>
							<FormLabel>{label}</FormLabel>
							<Select
								instanceId={randomId + 'profince'}
								className={styles.select__}
								inputId={randomId + 'profince'}
								name={label.trim()}
								value={
									value ?? {
										label: initProvinsi?.name,
										value: initProvinsi?.provinceCode,
									} ?? { label: '', value: '' }
								}
								isDisabled={true}
								useBasicStyles
								onChange={(newValue: SingleValue<object | OptionType>) => {
									if (newValue !== null) {
										const value = (newValue as OptionType).value;
										const label = (newValue as OptionType).label;
										setProvinsiUser({
											provinceCode: value ?? '',
											name: label,
										});
										setIsLabelProvinsi(label);
										setProvinceCode(value ?? '');
										return onChange(newValue);
									}
								}}
								placeholder="pilih salah satu"
								options={listItemProvinsi ?? [{ label: '', value: '' }]}
								isMulti={false}
							/>
						</Flex>
						<Flex flexDir="column" flex={1}>
							{provinceCode.length > 0 && (
								<>
									<FormLabel>Kabupaten</FormLabel>
									<Select
										instanceId={randomId + 'regency'}
										className={styles.select__}
										inputId={randomId + 'regency'}
										name={label.trim()}
										value={
											{
												label: initKabupaten?.name,
												value: initKabupaten?.regencyCode,
											} ?? { label: '', value: '' }
										}
										isDisabled={true}
										useBasicStyles
										onChange={(newValue: SingleValue<object | OptionType>) => {
											if (newValue !== null) {
												const value = (newValue as OptionType).value;
												const label = (newValue as OptionType).label;
												setIsLabelRegency(label);
												setRegencyCode(value ?? '');
												setKabupatenUser({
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
						<Flex flexDir="column" flex={1}>
							{regencyCode.length > 0 && (
								<>
									<FormLabel>Kecamatan</FormLabel>
									<Select
										instanceId={randomId + 'district'}
										className={styles.select__}
										inputId={randomId + 'district'}
										name={label.trim()}
										value={
											{
												label: initKecamatan?.name,
												value: initKecamatan?.districtCode,
											} ?? { label: '', value: '' }
										}
										isDisabled={true}
										useBasicStyles
										onChange={(newValue: SingleValue<object | OptionType>) => {
											if (newValue !== null) {
												const value = (newValue as OptionType).value;
												const label = (newValue as OptionType).label;
												setIsLabelDistrict(label);
												setDistrictCode(value ?? '');
												setKecamatanUser({
													districtCode: value ?? '',
													name: label,
												});
											}
										}}
										placeholder="pilih salah satu"
										options={districtOption}
										isMulti={false}
									/>
								</>
							)}
						</Flex>
					</SimpleGrid>
					<FormErrorMessage>{error?.errorMessage}</FormErrorMessage>
				</FormControl>
			</Flex>
		</>
	);
};

export default SelectFieldProvinsi;
