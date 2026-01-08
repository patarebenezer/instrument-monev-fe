import {
	Box,
	Button,
	Icon,
	Input,
	InputGroup,
	InputProps,
	InputRightElement,
	Link,
	Text,
} from '@chakra-ui/react';
import React from 'react';
import { IoEye, IoEyeOff } from 'react-icons/io5';

interface PasswordTextFieldProps {
	inputProps?: InputProps | undefined;
	isDisabled?: boolean;
	onChange: (v: string) => void;
	value?: string;
	isRequired?: boolean;
	isResetPassword?: boolean;
	isValidNIP?: boolean;
	isPassword?: boolean;
	handleShowPassword: () => void;
}

const PasswordTextField = ({
	inputProps,
	isDisabled,
	onChange,
	value,
	isRequired,
	isResetPassword,
	isValidNIP,
	isPassword,
	handleShowPassword,
}: PasswordTextFieldProps) => {
	return (
		<>
			<>
				<InputGroup w="100%">
					<Input
						{...inputProps}
						w="100%"
						type={isPassword ? 'password' : 'text'}
						disabled={isDisabled}
						onChange={(event) => {
							onChange(event.target.value);
						}}
						value={value ?? ''}
						required={isRequired}
						color="gray.700"
						_hover={{ borderColor: 'green.700' }}
					/>
					<InputRightElement>
						<Button
							bg={isValidNIP ? 'green.400' : 'black'}
							disabled
							h="100%"
							size="sm"
							onClick={handleShowPassword}
							_hover={{
								bg: isValidNIP ? 'green.400' : 'black',
							}}
						>
							{isPassword === true ? (
								<Icon as={IoEye} color="white" />
							) : (
								<Icon as={IoEyeOff} color="white" />
							)}
						</Button>
					</InputRightElement>
				</InputGroup>
				{isResetPassword === undefined ? null : (
					<Box pt={6} display="flex" width="100%" justifyContent="flex-end">
						<Text fontSize="xs">Lupa Password? &nbsp;</Text>
						<Link
							fontSize="xs"
							href="/imonev/forgot_password"
							color="green.500"
							_hover={{
								cursor: 'pointer',
							}}
						>
							Klik disini
						</Link>
					</Box>
				)}
			</>
		</>
	);
};

export default PasswordTextField;
