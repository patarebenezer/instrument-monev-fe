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
	isDisabled?: boolean;
}

const NumberField = (props: NumberFieldProps) => {
	const {
		field: { onChange, value },
		error,
	} = useTsController<number>();

	const { label, numberInputProps, isValidWa, isDisabled, isHidden } = props;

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
			{isHidden === undefined ? (
				<>
					{isValidWa === undefined ? (
						<>
							<NumberInput
								{...numberInputProps}
								isDisabled={isDisabled === undefined ? false : true}
								value={value ?? 0}
								_hover={{ borderColor: 'green.700' }}
								onChange={(_stringValue, numberValue) => {
									onChange(numberValue);
								}}
							>
								<NumberInputField fontSize="13" />
							</NumberInput>
							<FormErrorMessage>{error?.errorMessage}</FormErrorMessage>
						</>
					) : (
						<>
							<NumberInput
								{...numberInputProps}
								isDisabled={isDisabled === undefined ? false : true}
								value={value ?? 0}
								_hover={{ borderColor: 'green.700' }}
								onChange={(_stringValue, numberValue) => {
									onChange(numberValue);
								}}
							>
								<NumberInputField fontSize="13" />
							</NumberInput>
							<FormErrorMessage>{error?.errorMessage}</FormErrorMessage>
							{isValidationdWA === 0 && null}
						</>
					)}
				</>
			) : null}
		</FormControl>
	);
};

export default NumberField;
