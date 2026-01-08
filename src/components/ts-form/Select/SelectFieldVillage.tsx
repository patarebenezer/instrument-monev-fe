import {
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
} from '@chakra-ui/react';
import { useTsController } from '@ts-react/form';
import { Select, SingleValue } from 'chakra-react-select';
import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useId } from 'react';

import styles from '@/components/ts-form/form.module.css';

import { useGetDataKelurahan } from '@/hooks/utils/useGetDataKelurahan';

import { SelectFieldProps } from '@/components/ts-form/Select/Select';

import { kecamatanUser, kelurahanUser } from '@/store/provinsi';

type OptionType = {
	label: string;
	value: string;
};

const SelectFieldVillage = (props: SelectFieldProps) => {
	const { options, label, isVillage } = props;
	const kecamatanInfo = useAtomValue(kecamatanUser);

	const setKelurahanUser = useSetAtom(kelurahanUser);
	const randomId = useId();
	const getDataKelurahan = useGetDataKelurahan();

	useEffect(() => {
		if (kecamatanInfo !== null) {
			getDataKelurahan;
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [kecamatanInfo]);

	const {
		field: { onChange, value },
		error,
	} = useTsController<object>();

	return (
		<>
			{isVillage !== undefined && (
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
									setKelurahanUser({
										villageCode: value,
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

export default SelectFieldVillage;
