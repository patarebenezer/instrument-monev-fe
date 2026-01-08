/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box } from '@chakra-ui/react';
import { Select } from 'chakra-react-select';
import React, { useId } from 'react';

const customStyles = {
	control: (provided: any) => ({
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
	dropdownIndicator: (provided: any) => ({
		...provided,
		color: 'black',
		backgroundColor: 'transparent',
	}),
	menu: (provided: any) => ({
		...provided,
		borderRadius: 'none',
		marginTop: 0,
		boxShadow: 'none',
	}),
	option: (provided: any, state: any) => ({
		...provided,
		backgroundColor: state.isSelected ? '#E2E8F0' : 'white',
		color: 'black',
		cursor: 'pointer',
		':hover': {
			backgroundColor: '#9AE6B4',
		},
	}),
	multiValue: (provided: any) => ({
		...provided,
		backgroundColor: '#9AE6B4',
		borderRadius: 'none',
		padding: '0 4px',
		margin: '2px',
	}),
	multiValueRemove: (provided: any) => ({
		...provided,
		color: 'black',
		':hover': {
			backgroundColor: 'transparent',
			color: 'black',
		},
	}),
	placeholder: (provided: any) => ({
		...provided,
		color: 'black',
	}),
};

type OptionType = {
	value: string;
	label: string;
};

type Props = {
	placeholder?: string | number;
	options: any;
	isLoading?: boolean;
	isMulti?: boolean;
	isCustomData?: boolean;
	isDashboard?: boolean;
	name: string;
	selectValue?: OptionType[] | OptionType | null;
	fullWidth?: boolean;
	setValue: (value: any) => void;
	returnString?: boolean;
	isDisabled?: boolean;
};

const SelectOption = ({
	placeholder,
	options,
	isLoading = false,
	isCustomData = false,
	name,
	selectValue,
	isDashboard,
	fullWidth = false,
	setValue,
	returnString = false,
	isDisabled,
}: Props) => {
	const newOptions: OptionType[] = React.useMemo(() => {
		if (isCustomData) {
			return options;
		}
		if (isLoading) {
			return [{ value: 'loading', label: 'Loading...' }];
		} else if (options) {
			return options.map((item: any) => ({
				value: item,
				label: item,
			}));
		} else {
			return [{ value: 'no-option', label: 'No option available' }];
		}
	}, [isCustomData, isLoading, options]);

	const handleSelectChange = (newValue: any, name: string) => {
		if (!newValue) {
			return [{ value: '', label: '' }];
		}

		const selectedValues = newValue as OptionType;

		if (returnString) {
			const selectedValueString = Array.isArray(selectedValues)
				? selectedValues.map((value) => value.value)
				: selectedValues.value;

			setValue((previous: any) => ({
				...previous,
				[name]: selectedValueString,
			}));
		} else {
			setValue((previous: any) => ({
				...previous,
				[name]: selectedValues,
			}));
		}
	};

	const randomId = useId();

	return (
		<Box
			fontSize="sm"
			width={
				isDashboard
					? { md: fullWidth ? '100%' : '55%', sm: '100%' }
					: { md: fullWidth ? '100%' : '220px', sm: '100%' }
			}
		>
			<Select
				isDisabled={isDisabled}
				size={['sm', 'sm', 'md', 'md']}
				inputId={randomId}
				instanceId={randomId}
				placeholder={placeholder}
				styles={{
					container: (provider) => ({
						...provider,
						fontSize: '12px',
						width: '100%',
					}),
				}}
				options={newOptions}
				chakraStyles={customStyles}
				value={selectValue}
				onChange={(newValue) => handleSelectChange(newValue, name)}
				focusBorderColor="green.500"
			/>
		</Box>
	);
};

export default SelectOption;
