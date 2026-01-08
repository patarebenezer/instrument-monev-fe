import {
	FormControl,
	FormErrorMessage,
	FormLabel,
	HStack,
} from '@chakra-ui/react';
import { useTsController } from '@ts-react/form';
import { Props as SelectProps, Select, SingleValue } from 'chakra-react-select';
import { useId } from 'react';

import { BaseFieldProps } from '@/components/ts-form/types/base_field_props';

export interface CustomSelectOption {
	label: string;
	value: string;
	isDisabled?: boolean;
}

interface SelectFieldProps extends BaseFieldProps {
	selectProps?: SelectProps;
	options: CustomSelectOption[];
	isHalf?: boolean | undefined;
	isShort?: boolean | undefined;
	isMostShort?: boolean | undefined;
}

const SelectField = (props: SelectFieldProps) => {
	const { options, label, isHalf } = props;
	const randomId = useId();

	const {
		field: { onChange, value },
		error,
	} = useTsController<object | undefined>();

	return (
		<>
			{isHalf === undefined ? (
				<FormControl isInvalid={!!error} w="100%" py={1}>
					<FormLabel>{label}</FormLabel>
					<Select
						instanceId={randomId}
						inputId={randomId}
						name={label.trim()}
						value={value ?? {}}
						defaultValue={value}
						useBasicStyles
						onChange={(newValue: SingleValue<object>) => {
							if (newValue !== null) {
								return Promise.all([onChange(newValue)]);
							}
						}}
						placeholder="pilih salah satu"
						options={options}
						isMulti={false}
					/>
					<FormErrorMessage>{error?.errorMessage}</FormErrorMessage>
				</FormControl>
			) : (
				<HStack width="50%">
					<FormControl
						isInvalid={!!error}
						py={1}
						display="flex"
						flexDir="column"
						gap={2}
					>
						<FormLabel>{label}</FormLabel>
						<Select
							instanceId={randomId}
							inputId={randomId}
							name={label.trim()}
							useBasicStyles
							value={value ?? {}}
							defaultValue={value}
							onChange={(newValue: SingleValue<object>) => {
								if (newValue !== null) {
									return Promise.all([onChange(newValue)]);
								}
							}}
							placeholder="pilih salah satu"
							options={options}
							isMulti={false}
						/>
						<FormErrorMessage>{error?.errorMessage}</FormErrorMessage>
					</FormControl>
				</HStack>
			)}
		</>
	);
};

export default SelectField;
