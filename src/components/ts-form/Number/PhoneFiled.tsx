import {
	FormControl,
	FormErrorMessage,
	FormLabel,
	NumberInput,
	NumberInputField,
	NumberInputProps,
} from '@chakra-ui/react';
import { useTsController } from '@ts-react/form';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';

import { BaseFieldProps } from '@/components/ts-form/types/base_field_props';

import { biodataUser } from '@/store/biodata';

interface NumberFieldProps extends BaseFieldProps {
	numberInputProps?: NumberInputProps;
	isValidWa?: boolean;
}

const PhoneField = (props: NumberFieldProps) => {
	const {
		field: { onChange, value },
		error,
	} = useTsController<string>();

	const { label, numberInputProps, isValidWa } = props;

	const user = useAtomValue(biodataUser);

	const [isValidationdWA, setIsValidWA] = useState<number | undefined>(0);

	useEffect(() => {
		if (isValidWa === true) {
			setIsValidWA(user?.no_telepon_is_verified ?? 0);
		}
		return () => {};
	}, [isValidWa, user?.no_telepon_is_verified]);

	return (
		<FormControl isInvalid={!!error}>
			<FormLabel>{label}</FormLabel>
			{isValidWa === undefined ? (
				<>
					<NumberInput
						{...numberInputProps}
						value={value ?? 0}
						_hover={{ borderColor: 'green.700' }}
						onChange={(_stringValue, _) => {
							onChange(_stringValue);
						}}
					>
						<NumberInputField fontSize="13" disabled />
					</NumberInput>
					<FormErrorMessage>{error?.errorMessage}</FormErrorMessage>
				</>
			) : (
				<>
					<NumberInput
						{...numberInputProps}
						value={value ?? 0}
						_hover={{ borderColor: 'green.700' }}
						onChange={(_stringValue, _) => {
							onChange(_stringValue);
						}}
						isDisabled={true}
					>
						<NumberInputField fontSize="13" />
					</NumberInput>
					<FormErrorMessage>{error?.errorMessage}</FormErrorMessage>
					{isValidationdWA === 0 && null}
				</>
			)}
		</FormControl>
	);
};

export default PhoneField;
