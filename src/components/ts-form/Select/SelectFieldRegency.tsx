import {
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
} from '@chakra-ui/react';
import { useTsController } from '@ts-react/form';
import { Select, SingleValue } from 'chakra-react-select';
import { useSetAtom } from 'jotai';
import { useId } from 'react';

import styles from '@/components/ts-form/form.module.css';

import { SelectFieldProps } from '@/components/ts-form/Select/Select';

import { kabupatenUser } from '@/store/provinsi';

type OptionType = {
	label: string;
	value: string;
};

const SelectFieldRegency = (props: SelectFieldProps) => {
	const { options, label, isRegency } = props;

	const setKabupatenUser = useSetAtom(kabupatenUser);

	const randomId = useId();

	const {
		field: { onChange, value },
		error,
	} = useTsController<object>();

	return (
		<>
			{isRegency !== undefined && (
				<Flex w="50%" flex={1}>
					<FormControl isInvalid={!!error} py={1}>
						<FormLabel>{label}</FormLabel>
						<Select
							instanceId={randomId}
							className={styles.select__}
							inputId={randomId}
							name={label.trim()}
							value={value}
							useBasicStyles
							onChange={(newValue: SingleValue<object>) => {
								if (newValue !== null) {
									const value = (newValue as OptionType).value;
									const label = (newValue as OptionType).label;
									setKabupatenUser({
										regencyCode: value,
										name: label,
									});
									return onChange(newValue);
								}
							}}
							placeholder="pilih salah satu"
							options={options}
							isMulti={false}
						/>
						<FormErrorMessage>{error?.errorMessage}</FormErrorMessage>
					</FormControl>
				</Flex>
			)}
		</>
	);
};

export default SelectFieldRegency;
