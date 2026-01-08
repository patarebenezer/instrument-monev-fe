import { Flex } from '@chakra-ui/react';
import { Select, SingleValue } from 'chakra-react-select';
import { useAtom } from 'jotai';
import { useEffect, useId, useState } from 'react';

import { CustomSelectOption } from '@/components/ts-form/Select';
import { SelectFieldProps } from '@/components/ts-form/Select/Select';

import { apiImonev } from '@/store/api';
import { queryParametersFilterDashboard } from '@/store/perjadin/permohonan';

export const customStyles = {
	control: (provided: object) => ({
		...provided,
		borderRadius: 'md',
		borderColor: 'black',
		minHeight: '40px',
		height: '40px',
		w: '100%',
		':hover': {
			borderColor: 'black',
		},
	}),
	indicatorSeparator: () => ({
		display: 'none',
	}),
	dropdownIndicator: (provided: object) => ({
		...provided,
		color: 'black',
		backgroundColor: 'transparent',
	}),
	menu: (provided: object) => ({
		...provided,
		borderRadius: 'none',
		marginTop: 0,
		boxShadow: 'none',
	}),
	option: (provided: object) => ({
		...provided,
		backgroundColor: 'white',
		color: 'black',
		cursor: 'pointer',
		':hover': {
			backgroundColor: '#9AE6B4',
		},
	}),
	multiValue: (provided: object) => ({
		...provided,
		backgroundColor: '#9AE6B4',
		borderRadius: 'none',
		padding: '0 4px',
		margin: '2px',
	}),
	multiValueRemove: (provided: object) => ({
		...provided,
		color: 'black',
		':hover': {
			backgroundColor: 'transparent',
			color: 'black',
		},
	}),
	placeholder: (provided: object) => ({
		...provided,
		color: 'black',
	}),
};

export type OptionType = {
	label?: string;
	value?: string;
};

type Administation = {
	id?: number;
	code?: string;
	nama_kecamatan?: string;
	name?: string;
	nama_kabupaten: string;
	nama_ibukota: string;
};

/**
 * component select region, hit aman api
 * used for selecting area for dashboard admin, instrument without nsm, etc
 *
 * @param {SelectFieldProps} props
 * @return {*}
 */

const SelectRegion = (props: SelectFieldProps) => {
	const [queryParameters, setQueryParameters] = useAtom(
		queryParametersFilterDashboard
	);

	const { regionInstrument } = queryParameters;
	const [isProvinsi, setIsProvinsi] = useState<string>('');
	const [provinceOption, setProvinceOption] = useState<CustomSelectOption[]>([
		{ label: '', value: '' },
	]);

	const { label, placeholder } = props;

	const [isLabelProvinsi, setIsLabelProvinsi] = useState<string | undefined>(
		''
	);

	const randomId = useId();

	// eslint-disable-next-line sonarjs/cognitive-complexity
	useEffect(() => {
		if (isProvinsi.length === 0) {
			apiImonev.get('/api/v1/administation/province').then((result) => {
				const { data } = result;
				setProvinceOption(
					data?.data?.map((element: Administation) => {
						return {
							value: element?.code,
							label: element?.name,
						};
					})
				);
			});
			setQueryParameters({
				...queryParameters,
				regionInstrument:
					{
						label: isLabelProvinsi ?? '',
						value: isProvinsi,
					} ?? {},
			});
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isProvinsi, isLabelProvinsi]);

	return (
		<>
			<Flex w={['full', 'full', 'fit-content', 'fit-content']}>
				<Flex w="full" flexDir="column" flex={1}>
					<Select
						instanceId={randomId + 'profince'}
						placeholder={placeholder}
						styles={{
							container: (provider) => ({
								...provider,
								fontSize: '12px',
								width: '100%',
							}),
						}}
						inputId={randomId + 'profince'}
						name={label.trim()}
						chakraStyles={customStyles}
						value={
							regionInstrument?.value.length === 0
								? {
										value: 'Pilih provinsi',
										label: 'Pilih provinsi',
								  }
								: {
										value: regionInstrument?.value,
										label: regionInstrument?.label,
								  }
						}
						onChange={(newValue: SingleValue<object | OptionType>) => {
							if (newValue !== null) {
								const value = (newValue as OptionType).value;
								const label = (newValue as OptionType).label;
								setIsLabelProvinsi(label);
								setIsProvinsi(value ?? '');
								setQueryParameters({
									...queryParameters,
									regionInstrument:
										{
											label: label ?? '',
											value: value ?? '',
										} ?? {},
								});
							}
						}}
						options={provinceOption ?? [{ label: '', value: '' }]}
						isMulti={false}
					/>
				</Flex>
			</Flex>
		</>
	);
};

export default SelectRegion;
