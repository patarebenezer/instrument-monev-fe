/* eslint-disable sonarjs/cognitive-complexity */
/* eslint-disable sonarjs/no-all-duplicated-branches */
import {
	Button,
	FormControl,
	FormErrorMessage,
	FormLabel,
	HStack,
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
import { useEffect, useState } from 'react';
// eslint-disable-next-line import/no-named-as-default
import Calendar from 'react-calendar';
import { Value } from 'react-calendar/dist/cjs/shared/types';
import { GoCalendar } from 'react-icons/go';
import { IoCheckmarkCircle } from 'react-icons/io5';
import { MdSync } from 'react-icons/md';

import { BaseFieldProps } from '@/components/ts-form/types/base_field_props';

interface TextFieldProps extends BaseFieldProps {
	inputProps?: InputProps;
	textAreaProps?: TextareaProps;
	isHalf?: boolean | undefined;
	isRequired?: boolean | undefined;
	isDisabled?: boolean | undefined;
	isArea?: boolean | undefined;
	isDate?: boolean | undefined;
	isValidator?: boolean | undefined;
	defaultValue?: string | undefined;
	isChange?: (value: boolean) => void;
}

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
		defaultValue,
	} = props;

	const [show, setShow] = useState(false);
	const [isValidNIP, setIsValidNIP] = useState(false);
	const handleClick = () => setShow(!show);
	const handleValidNIP = () => setIsValidNIP(!isValidNIP);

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
			const month = new Date(dateInitial).getMonth();
			const day = new Date(dateInitial).getDate();
			onChange(`${day}/${month}/${years}`);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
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
										<Input
											{...inputProps}
											w="100%"
											disabled={isDisabled}
											onChange={(event) => {
												onChange(event.target.value);
											}}
											value={value ?? ''}
											defaultValue={defaultValue}
											required={isRequired}
											color="GreenPrimary.400"
											_hover={{ borderColor: 'brand.700' }}
										/>
									) : (
										<Textarea
											{...textAreaProps}
											w="100%"
											disabled={isDisabled}
											onChange={(event) => onChange(event.target.value)}
											value={value ?? defaultValue}
											defaultValue={defaultValue}
											required={isRequired}
											color="GreenPrimary.400"
											_hover={{ borderColor: 'brand.700' }}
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
											value={value ?? defaultValue}
											defaultValue={defaultValue}
											color="GreenPrimary.400"
											_hover={{ borderColor: 'brand.700' }}
										/>
										<FormErrorMessage mt={-1}>
											{error?.errorMessage}
										</FormErrorMessage>
									</FormControl>
								</HStack>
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
							<InputGroup w="40%">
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
									value={value ?? defaultValue}
									defaultValue={defaultValue}
									color="GreenPrimary.400"
									_hover={{ borderColor: 'brand.700' }}
								/>
								<InputRightElement>
									<Button
										bg={isValidNIP ? '#006316' : 'black'}
										disabled
										h="100%"
										size="sm"
										onClick={handleValidNIP}
										_hover={{
											bg: isValidNIP ? '#006316' : 'black',
										}}
									>
										{isValidNIP === true ? (
											<MdSync color="white" />
										) : (
											<MdSync color="white" />
										)}
									</Button>
								</InputRightElement>
							</InputGroup>
						</FormControl>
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
					<InputGroup w="40%">
						<Input
							{...inputProps}
							onChange={(event) => onChange(event.target.value)}
							disabled={isDisabled}
							required={isRequired}
							value={value ?? '__/__/____'}
							defaultValue={defaultValue}
							color="GreenPrimary.400"
							_hover={{ borderColor: 'brand.700' }}
						/>
						<InputRightElement width="4.5rem">
							<Button
								h="1.75rem"
								bg="transparent"
								size="sm"
								onClick={handleClick}
							>
								{show ? (
									<GoCalendar color="#CBD5E0" />
								) : (
									<GoCalendar color="black" />
								)}
							</Button>
						</InputRightElement>
					</InputGroup>

					<FormErrorMessage mt={-1}>{error?.errorMessage}</FormErrorMessage>
					{show === true && (
						<Calendar
							onChange={(data: Value) => {
								if (data) {
									const years = new Date(data?.toString()).getFullYear();
									const month = new Date(data?.toString()).getMonth();
									const day = new Date(data?.toString()).getDate();
									onChange(format(new Date(years, month, day), 'dd/MM/yyyy'));
									setDate(new Date(data?.toString()));
								}
								setShow(false);
							}}
							value={date}
						/>
					)}
				</FormControl>
			)}
		</>
	);
};

export default TextField;
