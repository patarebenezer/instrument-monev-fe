// eslint-disable-next-line simple-import-sort/imports
import {
	Box,
	Button,
	Checkbox,
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
	HStack,
	Icon,
	IconButton,
	Input,
	InputProps,
	List,
	Table,
	Tbody,
	Td,
	Text,
	Thead,
	Tooltip,
	Tr,
} from '@chakra-ui/react';
import { useTsController } from '@ts-react/form';
import { Props as SelectProps, Select, SingleValue } from 'chakra-react-select';
import { useAtom, useAtomValue } from 'jotai';
import { useEffect, useId, useState } from 'react';
import { MdAdd } from 'react-icons/md';

import { BaseFieldProps } from '@/components/ts-form/types/base_field_props';

import {
	excelDataAtom,
	optionNumberFile,
	optionReferenceFile,
	referenceQuestion,
} from '@/store/intrument/form';
import { BiInfoCircle, BiTrash } from 'react-icons/bi';
import { ReferenceQuestionType } from '@/types/instrument';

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
	isValidateFileReference?: boolean;
}

type OptionReference = {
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
const SelectObjectInput = (props: SelectFieldProps) => {
	const { label, selectProps, isValidateFileReference } = props;

	const {
		field: { onChange, value },
		error,
	} = useTsController<ReferenceQuestionType[]>();

	const [isAdding, setIsAdding] = useState(false);

	const [initialValue, setInitialValue] = useState<ReferenceQuestionType>({
		id: 1,
		question_number: 1,
		question_text: '',
		unique_params: '',
		column_reference: '',
		isKey: false,
	});

	const optionObject = useAtomValue(optionReferenceFile);
	const [optionNumber, setOptionNumber] = useAtom(optionNumberFile);

	const [defaultValue, setDefaultValue] = useAtom(referenceQuestion);

	const [valueOptionReference, setValueOptionReference] = useState<{
		label: string;
		value: string;
	}>();

	const [numberOptionReference, setNumberOptionReference] = useState<{
		label: string;
		value: number;
	}>();

	useEffect(() => {
		const newOptions = [];
		for (let index = 1; index <= 100; index++) {
			newOptions.push({ label: index.toString(), value: index });
		}
		setOptionNumber(newOptions);
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const handleChange = (
		// eslint-disable-next-line unicorn/prevent-abbreviations
		e: React.ChangeEvent<HTMLInputElement>,
		field: keyof ReferenceQuestionType
	) => {
		setInitialValue({
			...initialValue,
			id: defaultValue.length + 1,
			[field]: e.target.value,
			isKey: e.target.checked,
			column_reference: valueOptionReference?.value ?? '',
			question_number: numberOptionReference?.value ?? 0,
		});
	};

	const onChangeReference = (value: string) => {
		setValueOptionReference({ label: value, value: value });
	};

	const onChangeNumberReference = (value: string) => {
		setNumberOptionReference({ label: value, value: Number.parseInt(value) });
	};

	const handleAdd = () => {
		if (isAdding) {
			setDefaultValue([...defaultValue, initialValue]);
			setInitialValue({
				id: 0,
				question_number: 0,
				question_text: '',
				unique_params: '',
				column_reference: '',
				isKey: false,
			});
			onChange(defaultValue);
			setIsAdding(false); // Hide input fields after adding
		} else {
			setIsAdding(true); // Show input fields when "Add" is clicked
		}
	};

	const randomId = useId();
	const fileData = useAtomValue(excelDataAtom);

	const handleDeleteItemReference = (id: number) => {
		const filterData = defaultValue.filter(
			(item) => item.question_number !== id
		);

		setDefaultValue(filterData);
	};

	useEffect(() => {
		if (defaultValue) {
			onChange(defaultValue);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [defaultValue]);

	return (
		<>
			{isValidateFileReference ? (
				<Box maxW="full" overflowX="scroll" fontSize="sm">
					<Table fontWeight="normal">
						{!!value && value?.length === 0 ? (
							<Tbody>
								<Tr>
									<Td>
										<Flex w="full" justifyContent="center" alignItems="center">
											<Text fontWeight="bold">Tidak Ada File Referensi</Text>
										</Flex>
									</Td>
								</Tr>
							</Tbody>
						) : (
							<>
								<Thead fontWeight="bold" bg="GreenPrimary.50">
									<Tr>
										<Td>No Pertanyaan</Td>
										<Td>Pertanyaan</Td>
										<Td>Parameter Pertanyaan</Td>
										<Td>
											<Box>
												<Text>Referensi Jawaban</Text>
												<Tooltip
													label="Nama column pada file yang Anda upload"
													placement="bottom-end"
												>
													<Icon position="relative" as={BiInfoCircle} ml={1} />
												</Tooltip>
											</Box>
										</Td>
										<Td>Action</Td>
									</Tr>
								</Thead>

								{!!value &&
									value.map((item, index) => (
										<Tbody key={index}>
											<Tr>
												<Td>{item.question_number}</Td>
												<Td>{item.question_text}</Td>
												<Td>{item.unique_params}</Td>
												<Td>{item.column_reference}</Td>
												<Td>
													<HStack>
														<IconButton
															aria-label="delete-referenc"
															colorScheme="red"
															size="sm"
															icon={<Icon as={BiTrash} />}
															onClick={() => handleDeleteItemReference(item.id)}
														/>
													</HStack>
												</Td>
											</Tr>
										</Tbody>
									))}
							</>
						)}
					</Table>
				</Box>
			) : (
				<FormControl isInvalid={!!error} minW="100%" w="100%" py={1}>
					<Text w="full" textAlign="center" pb={2} pt={4}>
						{label}
					</Text>

					{isAdding && optionObject.length > 1 && (
						<Box my={4}>
							<Box mb={4}>
								<Select
									{...selectProps}
									inputId={randomId}
									name={label.trim()}
									required
									value={
										valueOptionReference ?? {
											label: 'Pilih referensi kolom',
											value: 'Pilih referensi kolom',
										}
									}
									useBasicStyles
									onChange={(
										newValue: SingleValue<
											{ value: string; label: string } | unknown
										>
									) => {
										if (!!newValue && newValue !== null) {
											const value = (newValue as OptionReference).value;
											return onChangeReference(value);
										}
									}}
									placeholder="Pilih referensi kolom"
									options={optionObject}
									isMulti={false}
								/>
							</Box>
							<Box mb={4}>
								<FormLabel>Nomor Pertanyaan</FormLabel>
								<Select
									{...selectProps}
									inputId={randomId}
									required
									value={
										numberOptionReference ?? {
											label: 'Pilih nomor pertanyaan',
											value: 'Pilih nomor pertanyaan',
										}
									}
									useBasicStyles
									onChange={(
										newValue: SingleValue<
											{ value: string; label: string } | unknown
										>
									) => {
										if (!!newValue && newValue !== null) {
											const value = (newValue as OptionReference).value;
											return onChangeNumberReference(value);
										}
									}}
									placeholder="Pilih nomor pertanyaan.."
									options={optionNumber}
									isMulti={false}
								/>
							</Box>
							<Box mb={4}>
								<FormLabel>Pertanyaan</FormLabel>
								<Input
									placeholder="Tulis pertanyaan.."
									value={initialValue.question_text}
									required
									// eslint-disable-next-line unicorn/prevent-abbreviations
									onChange={(e) => handleChange(e, 'question_text')}
								/>
							</Box>
							<Box mb={4}>
								<FormLabel>Parameter Pertanyaan (unique key)</FormLabel>
								<Input
									placeholder="Parameter pertanyaan.."
									value={initialValue.unique_params}
									required
									// eslint-disable-next-line unicorn/prevent-abbreviations
									onChange={(e) => handleChange(e, 'unique_params')}
								/>
							</Box>
							<Box mb={4}>
								<Flex
									gap={2}
									alignItems="center"
									textAlign="center"
									justifyContent="flex-start"
								>
									<Checkbox
										isDisabled={
											defaultValue.some((item) => item.isKey === true)
												? true
												: false
										}
										onChange={(event) => {
											handleChange(event, 'isKey');
										}}
										colorScheme="green"
										isChecked={initialValue.isKey}
										checked={initialValue.isKey}
									/>
									<FormLabel minH="full" alignContent="center" p={0} m={0}>
										Jadikan variabel data ini menjadi kunci pencarian data
									</FormLabel>
								</Flex>
							</Box>
						</Box>
					)}
					<Box
						as={Button}
						isDisabled={fileData.toString().length > 1 ? false : true}
						w="full"
						display="flex"
						flexDir="column"
						bg="green.200"
						color="green.600"
						rounded="md"
						justifyContent="center"
						alignItems="center"
						p={5}
						minH="20"
						_hover={{
							bg: 'green.100',
							cursor: 'pointer',
						}}
						onClick={handleAdd}
					>
						<Icon as={MdAdd} boxSize="8" />
						<Text fontWeight="bold" fontSize="md">
							{isAdding ? 'Tambah Referensi File' : 'Tambah'}
						</Text>
					</Box>

					<Box py={4}>
						<List spacing={3}>
							<Table fontWeight="normal" fontSize="sm">
								{defaultValue.length === 0 ? (
									<Tbody>
										<Tr>
											<Td>
												<Flex
													w="full"
													justifyContent="center"
													alignItems="center"
												>
													<Text fontWeight="bold">Tidak List Data</Text>
												</Flex>
											</Td>
										</Tr>
									</Tbody>
								) : (
									<>
										<Thead fontWeight="bold" bg="GreenPrimary.50">
											<Tr>
												<Td>Id</Td>
												<Td>No Pertanyaan</Td>
												<Td>Pertanyaan</Td>
												<Td>Parameter Pertanyaan</Td>
												<Td>Referensi Jawaban</Td>
												<Td>Action</Td>
											</Tr>
										</Thead>

										{defaultValue.map((item, index) => (
											<Tbody key={index}>
												<Tr>
													<Td>{item.id}</Td>
													<Td>{item.question_number}</Td>
													<Td>{item.question_text}</Td>
													<Td>{item.unique_params}</Td>
													<Td>{item.column_reference}</Td>
													<Td>
														<HStack>
															<IconButton
																aria-label="delete-referenc"
																colorScheme="red"
																size="sm"
																icon={<Icon as={BiTrash} />}
																onClick={() =>
																	handleDeleteItemReference(
																		item.question_number
																	)
																}
															/>
														</HStack>
													</Td>
												</Tr>
											</Tbody>
										))}
									</>
								)}
							</Table>
						</List>
					</Box>

					<FormErrorMessage>{error?.errorMessage}</FormErrorMessage>
				</FormControl>
			)}
		</>
	);
};

export default SelectObjectInput;
