import {
	FormControl,
	FormErrorMessage,
	FormLabel,
	HStack,
	Icon,
	IconButton,
	Input,
	InputGroup,
	InputProps,
	InputRightElement,
	List,
	ListItem,
	Text,
} from '@chakra-ui/react';
import { useTsController } from '@ts-react/form';
import { Props as SelectProps, Select, SingleValue } from 'chakra-react-select';
import { useAtom, useSetAtom } from 'jotai';
import { useCallback, useEffect, useId, useState } from 'react';
import { MdAdd } from 'react-icons/md';

import styles from '@/components/ts-form/form.module.css';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { BaseFieldProps } from '@/components/ts-form/types/base_field_props';

import { hideInputPNS, isUserPns } from '@/store/biodata';
import { formTypeInstrument } from '@/store/intrument/form';

export interface CustomSelectOption {
	label: string;
	value: string;
	isDisabled?: boolean;
}

export interface SelectFieldProps extends BaseFieldProps {
	isAddable?: boolean;
	placeholder?: string;
	selectProps?: SelectProps;
	inputProps?: InputProps;
	options: CustomSelectOption[];
	setPns?: (value: boolean) => void;
}

type OptionType = {
	label: string;
	value: string;
};

/**
 * ## Select field with option
 * - IsAddable
 * - IsHalf (width of input)
 *
 * @param {SelectFieldProps} props
 * @return {*}
 */

// eslint-disable-next-line sonarjs/cognitive-complexity
const SelectField = (props: SelectFieldProps) => {
	const {
		options,
		label,
		isHalf,
		isPns,
		isNotPns,
		selectProps,
		inputProps,
		placeholder,
		isAddable,
	} = props;
	const { errorToast } = useAppToast();
	const randomId = useId();
	const [searchQuery, setSearchQuery] = useState<string>('');

	const setTypeFormInstrument = useSetAtom(formTypeInstrument);

	// Mock data for autocomplete suggestions
	const suggestions = options;

	// Filter the suggestions based on the search query
	const filteredSuggestions = suggestions.filter((suggestion) => {
		return suggestion
			? suggestion.label?.toLowerCase().includes(searchQuery.toLowerCase())
			: '';
	});

	const {
		field: { onChange, value },
		error,
	} = useTsController<OptionType>();

	const [hideInput, setHideInput] = useAtom(hideInputPNS);

	const [optionFreeText, setOptionFreeText] = useState<boolean>(false);
	const setIsPns = useSetAtom(isUserPns);

	useEffect(() => {
		if (isPns === 0) {
			setHideInput(true);
		}
		if (isPns === 1) {
			setHideInput(false);
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isPns]);

	useEffect(() => {
		if (value?.value !== null || undefined) {
			setIsPns(Number.parseInt(value?.value ?? '0'));
		}
		if (value?.label === 'Lainnya') {
			setOptionFreeText(true);
		} else {
			setOptionFreeText(false);
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [value?.value]);

	const handleChangeAddable = useCallback(() => {
		onChange({ label: searchQuery, value: searchQuery });
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [searchQuery]);

	return (
		<>
			{isHalf === undefined ? (
				<FormControl isInvalid={!!error} minW="100%" w="100%" py={1}>
					<FormLabel>{label}</FormLabel>
					{isAddable === undefined ? (
						<Select
							{...selectProps}
							className={styles.select__}
							inputId={randomId}
							name={label.trim()}
							value={
								value === undefined
									? { label: 'Pilih salah satu', value: 'Pilih salah satu' }
									: value
							}
							useBasicStyles
							onChange={(newValue: SingleValue<object | unknown>) => {
								if (newValue !== null) {
									const value = (newValue as OptionType).value;

									if (Number.parseInt(value) === 0) {
										setHideInput(true);
									}
									if (Number.parseInt(value) === 1) {
										setHideInput(false);
									}
									return onChange(newValue);
								}
							}}
							placeholder={placeholder ?? 'pilih salah satu'}
							options={options}
							isMulti={false}
						/>
					) : (
						<>
							<InputGroup
								bg="white"
								rounded="2xl"
								display="flex"
								alignItems="center"
								justifyContent="center"
							>
								<Input
									type="text"
									rounded="md"
									name="address"
									autoComplete="street-address"
									placeholder="Cari..."
									color="gray.700"
									focusBorderColor="GreenPrimary.400"
									fontSize="13px"
									borderColor="gray.200"
									_hover={{
										border: 'gray.200',
									}}
									_active={{
										border: 'gray.200',
									}}
									aria-label="Search input"
									value={value?.value}
									// eslint-disable-next-line unicorn/prevent-abbreviations
									onChange={(e) => {
										setSearchQuery(e.target.value);
										onChange({ label: e.target.value, value: e.target.value });
									}}
								/>
								<InputRightElement pointerEvents="visible">
									<IconButton
										zIndex={999}
										p={2}
										cursor="pointer"
										type="button"
										size="sm"
										mr={2}
										bg={searchQuery === value?.value ? 'green.200' : 'gray.100'}
										rounded="sm"
										_hover={{
											bg: 'GreenPrimary.400',
											color: 'white',
										}}
										aria-label="optionsSelectIcon"
										onClick={() => {
											if (searchQuery.length > 3) {
												setTypeFormInstrument((previous) => [
													...previous,
													{ form_type: searchQuery },
												]);
												handleChangeAddable();
											} else {
												errorToast({
													description: 'Kategori komponent tidak valid',
												});
											}
										}}
										icon={<Icon as={MdAdd} />}
									/>
								</InputRightElement>
							</InputGroup>
							{searchQuery.length > 0 && filteredSuggestions.length > 0 ? (
								<List mt={2} gap={2}>
									{filteredSuggestions?.map((suggestion) => (
										<ListItem
											key={suggestion.label}
											textAlign="center"
											bg={
												suggestion.label === value?.value
													? 'green.200'
													: 'gray.100'
											}
											mb={2}
											onClick={() => {
												setSearchQuery(suggestion.label);
												handleChangeAddable();
											}}
										>
											<Text py={2} as="button" type="button" cursor="pointer">
												{suggestion.label}
											</Text>
										</ListItem>
									))}
								</List>
							) : null}
						</>
					)}

					<FormErrorMessage>{error?.errorMessage}</FormErrorMessage>
				</FormControl>
			) : (
				<>
					{isNotPns === undefined ? (
						<HStack w="100%" display={hideInput ? 'none' : 'block'}>
							<FormControl isInvalid={!!error} maxW="50%" w="100%" py={1}>
								<FormLabel>{label}</FormLabel>
								<Select
									{...selectProps}
									className={styles.select__}
									inputId={randomId}
									name={label.trim()}
									required={selectProps?.required}
									blurInputOnSelect
									value={
										value === undefined
											? { label: 'Pilih salah satu', value: 'Pilih salah satu' }
											: value
									}
									useBasicStyles
									onChange={(newValue: SingleValue<object | unknown>) => {
										if (newValue !== null) {
											return onChange(newValue);
										}
									}}
									placeholder={placeholder ?? 'pilih salah satu'}
									options={options}
									isMulti={false}
								/>
								<FormErrorMessage>{error?.errorMessage}</FormErrorMessage>
							</FormControl>
						</HStack>
					) : (
						<HStack w="100%">
							<FormControl isInvalid={!!error} maxW="50%" w="100%" py={1}>
								<FormLabel>{label}</FormLabel>
								<Select
									{...selectProps}
									className={styles.select__}
									inputId={randomId}
									name={label.trim()}
									blurInputOnSelect
									isDisabled={true}
									value={
										value === undefined
											? { label: 'Pilih salah satu', value: 'Pilih salah satu' }
											: value
									}
									useBasicStyles
									onChange={(newValue: SingleValue<object | unknown>) => {
										if (newValue !== null) {
											return onChange(newValue);
										}
									}}
									placeholder={placeholder ?? 'pilih salah satu'}
									options={options}
									isMulti={false}
								/>
								<FormErrorMessage>{error?.errorMessage}</FormErrorMessage>
							</FormControl>
						</HStack>
					)}
				</>
			)}
			{optionFreeText && (
				<Input
					size="md"
					{...inputProps}
					w="50%"
					onChange={(event) => {
						onChange({
							value: event.target.value,
							label: value?.label ?? '',
						});
					}}
					value={value?.value ?? ''}
					color="gray.700"
					_hover={{ borderColor: 'green.700' }}
				/>
			)}
		</>
	);
};

export default SelectField;
