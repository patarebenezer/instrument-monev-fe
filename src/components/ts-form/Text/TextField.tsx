import {
	Box,
	Button,
	FormControl,
	FormErrorMessage,
	FormLabel,
	HStack,
	Icon,
	Input,
	InputGroup,
	InputLeftElement,
	InputProps,
	InputRightElement,
	Textarea,
	TextareaProps,
} from '@chakra-ui/react';
import { useTsController } from '@ts-react/form';
import { format } from 'date-fns';
import { useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { Calendar } from 'react-calendar';
import { Value } from 'react-calendar/dist/cjs/shared/types';
import { GoCalendar } from 'react-icons/go';
import { IoCheckmarkCircle } from 'react-icons/io5';
import { MdSync } from 'react-icons/md';

import 'react-calendar/dist/Calendar.css';

import NormalTextField from '@/components/ts-form/Text/NormalTextField';
import PasswordTextField from '@/components/ts-form/Text/PasswordTextField';
import { BaseFieldProps } from '@/components/ts-form/types/base_field_props';

import { hideInputPNS } from '@/store/biodata';

interface TextFieldProps extends BaseFieldProps {
	inputProps?: InputProps;
	textAreaProps?: TextareaProps;
	isChange?: (value: boolean) => void;
}

// eslint-disable-next-line sonarjs/cognitive-complexity
const TextField = (props: TextFieldProps) => {
	const {
		label,
		textAreaProps,
		inputProps,
		isHalf,
		isRequired,
		isDisabled,
		isArea,
		isDate,
		isValidator,
		isPns,
		isResetPassword,
		isPasswordField,
		isHidden,
		isFullWidth,
	} = props;
	const [show, setShow] = useState(false);
	const [isValidNIP, setIsValidNIP] = useState(false);
	const [isPassword, setIsPassword] = useState(true);
	const handleClick = () => setShow(!show);
	const handleValidNIP = () => setIsValidNIP(!isValidNIP);
	const handleShowPassword = () => setIsPassword(!isPassword);

	const [hideInput, setHideInput] = useAtom(hideInputPNS);

	const {
		field: { onChange, value },
		error,
	} = useTsController<string>();

	const [date, setDate] = useState(new Date());

	useEffect(() => {
		if (isDate === true && value !== undefined) {
			const data = value;
			const dateInitial = new Date(data);
			const years = new Date(dateInitial).getFullYear();
			const month = new Date(dateInitial).getMonth() + 1;
			const day = new Date(dateInitial).getDate();
			setDate(new Date(dateInitial));
			onChange(`${day}/${month}/${years}`);
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isDate]);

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
		if (isValidator === true) {
			setIsValidNIP(true);
		}
		return () => {};
	}, [isValidator]);

	return (
		<>
			{isHidden === undefined ? (
				<>
					{isDate === undefined ? (
						<>
							{isValidator === undefined ? (
								<>
									{isHalf === undefined ? (
										<FormControl
											isInvalid={!!error}
											display="flex"
											flexDir="column"
											w="100%"
											py={1}
										>
											<FormLabel>{label}</FormLabel>
											{isArea === undefined ? (
												<>
													{isPasswordField === undefined ? (
														<NormalTextField
															inputProps={inputProps}
															isDisabled={isDisabled}
															onChange={onChange}
															value={value}
															isRequired={isRequired}
														/>
													) : (
														<PasswordTextField
															inputProps={inputProps}
															isDisabled={isDisabled}
															onChange={onChange}
															value={value}
															isRequired={isRequired}
															handleShowPassword={handleShowPassword}
															isResetPassword={isResetPassword}
															isValidNIP={isValidNIP}
															isPassword={isPassword}
														/>
													)}
												</>
											) : (
												<Textarea
													{...textAreaProps}
													w="100%"
													disabled={isDisabled}
													onChange={(event) => onChange(event.target.value)}
													value={value ?? ''}
													required={isRequired}
													color="gray.700"
													_hover={{ borderColor: 'green.700' }}
												/>
											)}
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
												<Input
													{...inputProps}
													w="98.5%"
													onChange={(event) => onChange(event.target.value)}
													disabled={isDisabled}
													required={isRequired}
													value={value ?? ''}
													color="gray.700"
													_hover={{ borderColor: 'green.700' }}
												/>
												<FormErrorMessage mt={-1}>
													{error?.errorMessage}
												</FormErrorMessage>
											</FormControl>
										</HStack>
									)}
								</>
							) : (
								<Box display={hideInput === true ? 'none' : 'block'}>
									<FormControl
										isInvalid={!!error}
										py={1}
										display="flex"
										flexDir="column"
										gap={2}
									>
										<FormLabel>{label}</FormLabel>
										<InputGroup w="100%">
											<InputLeftElement>
												{isValidNIP === true ? (
													<IoCheckmarkCircle color="#48BB78" />
												) : (
													<IoCheckmarkCircle color="white" />
												)}
											</InputLeftElement>
											<Input
												{...inputProps}
												onChange={(event) => onChange(event.target.value)}
												disabled={isDisabled}
												required={isRequired}
												value={value ?? ''}
												color="gray.700"
												_hover={{ borderColor: 'green.700' }}
											/>
											<InputRightElement>
												<Button
													bg={isValidNIP ? 'green.400' : 'black'}
													disabled
													h="100%"
													size="sm"
													onClick={handleValidNIP}
													_hover={{
														bg: isValidNIP ? 'green.400' : 'black',
													}}
												>
													<Icon as={MdSync} color="white" />
												</Button>
											</InputRightElement>
										</InputGroup>
									</FormControl>
								</Box>
							)}
						</>
					) : (
						<FormControl
							isInvalid={!!error}
							py={1}
							display="flex"
							flexDir="column"
							gap={2}
						>
							<FormLabel>{label}</FormLabel>
							<InputGroup w={isFullWidth === undefined ? '40%' : 'full'}>
								<Input
									{...inputProps}
									onChange={(event) => onChange(event.target.value)}
									disabled={isDisabled}
									required={isRequired}
									value={value ?? date.toISOString()}
									color="gray.700"
									_hover={{ borderColor: 'green.700' }}
								/>
								<InputRightElement width="4.5rem">
									<Button
										h="1.75rem"
										bg="transparent"
										size="sm"
										onClick={handleClick}
									>
										{show ? (
											<Icon as={GoCalendar} color="gray.100" />
										) : (
											<Icon as={GoCalendar} color="black" />
										)}
									</Button>
								</InputRightElement>
							</InputGroup>

							<FormErrorMessage mt={-1}>{error?.errorMessage}</FormErrorMessage>
							{show === true && (
								<Calendar
									value={date}
									onChange={(data: Value) => {
										if (data) {
											const years = new Date(data?.toString()).getFullYear();
											const month = new Date(data?.toString()).getMonth();
											const day = new Date(data?.toString()).getDate();
											setDate(new Date(data?.toString()));
											onChange(
												format(new Date(years, month, day), 'dd/MM/yyyy')
											);
										}
										setShow(false);
									}}
								/>
							)}
						</FormControl>
					)}
				</>
			) : null}
		</>
	);
};

export default TextField;
