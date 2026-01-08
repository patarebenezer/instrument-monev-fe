import {
	Box,
	Button,
	Flex,
	FormControl,
	FormLabel,
	Icon,
	Input,
	InputGroup,
	InputRightElement,
	Tooltip,
} from '@chakra-ui/react';
import { useQueryClient } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import React, { ChangeEvent, useRef } from 'react';
import { MdAppRegistration } from 'react-icons/md';

import { useInputToken } from '@/hooks/kuisioner/useInputToken';

import { tokenForm } from '@/store/intrument/form';

/**
 * ## Component Input Token
 *
 * @abstract
 * - Use atom ``tokenForm`` variable to handling input token
 * - Use mutation from function ``useInputToken``
 *
 * @author Adi Nugraha
 * @see function useInputToken()
 * @see atom tokenForm
 *
 * @return {*}
 */

export default function TokenInput(): JSX.Element {
	const { mutate: tokenValue } = useInputToken();

	const initialTokenReference = useRef<HTMLInputElement | null>(null);
	const [tokenInput, setTokenInput] = useAtom(tokenForm);
	const queryClient = useQueryClient();

	const handleAddToken = () => {
		tokenValue(
			{
				token: initialTokenReference.current?.value.toString() ?? '',
			},
			{
				onSuccess: async () => {
					setTokenInput('');
					return await queryClient.invalidateQueries({
						queryKey: ['get-biodata-user'],
					});
				},
			}
		);
	};

	return (
		<Box bg="white" mt={5} p="4" borderRadius="md">
			<Flex>
				<FormControl
					display="flex"
					w="full"
					flexDir={['column', 'column', 'row', 'row']}
				>
					<FormLabel
						minW={['full', 'full', 'fit-content', 'fit-content']}
						display="flex"
						p={2}
						fontSize="sm"
						justifyContent="center"
						bg="GreenPrimary.400"
						borderRadius="md"
						color="white"
					>
						Input Instrument Token Anda
					</FormLabel>
					<InputGroup display="flex">
						<Input
							bg="white"
							value={tokenInput}
							ref={initialTokenReference}
							placeholder="Masukan Token Anda"
							onChange={(event: ChangeEvent<HTMLInputElement>) => {
								setTokenInput(event.target.value);
							}}
						/>

						<InputRightElement>
							<Tooltip label="Daftarkan token anda">
								<Button
									bg="GreenPrimary.400"
									h="100%"
									size="sm"
									onClick={() => handleAddToken()}
									_hover={{
										bg: 'GreenPrimary.500',
									}}
								>
									<Icon as={MdAppRegistration} color="white" />
								</Button>
							</Tooltip>
						</InputRightElement>
					</InputGroup>
				</FormControl>
			</Flex>
		</Box>
	);
}
