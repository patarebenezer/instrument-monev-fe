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

import { useGetDataKecamatan } from '@/hooks/utils/useGetDataKecamatan';

import { SelectFieldProps } from '@/components/ts-form/Select/Select';

import { kabupatenUser, kecamatanUser } from '@/store/provinsi';

type OptionType = {
	label: string;
	value: string;
};

const SelectFieldDistrict = (props: SelectFieldProps) => {
	const { options, label, isDistrict } = props;
	const kabupatenInfo = useAtomValue(kabupatenUser);

	const setKecamatanUser = useSetAtom(kecamatanUser);
	const randomId = useId();

	const getDataKecamatan = useGetDataKecamatan();

	useEffect(() => {
		if (kabupatenInfo !== null) {
			getDataKecamatan;
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [kabupatenInfo]);

	const {
		field: { onChange, value },
		error,
	} = useTsController<object>();

	return (
		<>
			{isDistrict !== undefined && (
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
									setKecamatanUser({
										districtCode: value,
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

export default SelectFieldDistrict;
