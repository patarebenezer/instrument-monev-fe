import {
	Box,
	Button,
	Divider,
	Flex,
	FormControl,
	FormLabel,
	Icon,
	IconButton,
	Input,
	InputGroup,
	InputRightElement,
	List,
	ListIcon,
	ListItem,
	SimpleGrid,
	Spinner,
	Text,
} from '@chakra-ui/react';
import { useRouter } from 'next/router';
import React, { ChangeEvent, useCallback, useEffect, useState } from 'react';
import { BiNoEntry } from 'react-icons/bi';
import { IoIosAddCircleOutline } from 'react-icons/io';
import { MdCheckCircle, MdSearch } from 'react-icons/md';

import { useMasterFlagging } from '@/hooks/submission/useMasterFlagging';

import NoComponent from '@/components/instrument/NoComponent';

import { NewInstrumentInfo, ReferenceQuestionType } from '@/types/instrument';

type Props = {
	data: NewInstrumentInfo;
	setSelectedData: React.Dispatch<React.SetStateAction<never[]>>;
};

const FormInjection = ({ data, setSelectedData }: Props) => {
	const router = useRouter();
	const [searchInput, setSearchInput] = useState<string>('');
	const [isHaveFlaging, setIsHaveFlaging] = useState<boolean>(false);
	const [referenceVariable, setReferenceVariable] = useState('');
	const [isHandleSearch, setIsHandleSearch] = useState(false);
	const [_isDisableNext, setDisableNext] = useState(true);

	const { data: dataOption, isLoading } = useMasterFlagging({
		search: searchInput,
		instrumentId: data.kode_form,
		pathFileReference: data.path_reference_file,
		parameterReference: data.detail_reference,
	});

	useEffect(() => {
		if (!!data?.detail_reference && data.detail_reference?.length > 0) {
			setDisableNext(true);
			setIsHaveFlaging(true);
		}
		return () => {};
	}, [data?.detail_reference, isHaveFlaging]);

	const handleSearch = () => {
		setIsHandleSearch(true);
		if (searchInput.length < 4) {
			return;
		}

		if (isLoading === false) {
			setTimeout(() => {
				setIsHandleSearch(false);
			}, 2000);
		}

		return dataOption;
	};

	const handleAddData = useCallback(
		(variableKey: string) => {
			const filter = dataOption?.filter(
				(value: { [x: string]: string | string[] }) => {
					return value[referenceVariable].toString().includes(variableKey);
				}
			);

			setDisableNext(false);
			setSelectedData(filter);

			return filter;
		},
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[dataOption, referenceVariable]
	);

	const handleSearchReference = (
		event: ChangeEvent<HTMLInputElement>,
		item: ReferenceQuestionType
	) => {
		setSearchInput(event.target.value);
		setReferenceVariable(item.column_reference);
		setIsHandleSearch(true);
		if (event.target.value.length === 0) {
			return setIsHandleSearch(false);
		} else {
			setTimeout(() => {
				setIsHandleSearch(false);
			}, 2000);
		}
	};

	return (
		<Box minH="100%">
			{isHaveFlaging ? (
				<SimpleGrid columns={1}>
					<FormControl onSubmit={handleSearch}>
						{data?.detail_reference
							?.filter((item) => item.isKey === true)
							.map((item) => (
								<Flex flexDir="column" px="2" key={item.unique_params}>
									<FormLabel fontWeight="bold">
										Cari {item.question_text}
									</FormLabel>
									<InputGroup>
										<Input
											type="text"
											isDisabled={isLoading}
											placeholder={`Cari ${item.question_text} minimal 5 karakter`}
											value={searchInput}
											// eslint-disable-next-line unicorn/prevent-abbreviations
											onChange={(e: ChangeEvent<HTMLInputElement>) => {
												handleSearchReference(e, item);
											}}
										/>
										<InputRightElement>
											<IconButton
												type="submit"
												isDisabled={isLoading}
												aria-label="search_flagging"
												bg="transparent"
												minH="full"
												onClick={handleSearch}
												alignContent="cneter"
												icon={<Icon as={MdSearch} />}
											/>
										</InputRightElement>
									</InputGroup>
								</Flex>
							))}
					</FormControl>

					<Box>
						{isHandleSearch ? (
							<Flex
								w="full"
								minH="20"
								alignItems="center"
								justifyContent="center"
							>
								<Spinner />
							</Flex>
						) : (
							<Box minH="full" maxH="35rem" overflowY="scroll">
								{dataOption?.length === 0 && (
									<Flex
										justifyContent="center"
										h="20"
										alignItems="center"
										mt="10"
										flexDir="column"
									>
										<Icon as={BiNoEntry} fontSize="2xl" />
										<Text fontSize="xl" fontWeight="semibold">
											Tidak ada data
										</Text>
									</Flex>
								)}

								<List spacing={3} pt={5} pl={3}>
									{dataOption?.map(
										(
											value: { [x: string]: string },
											index: React.Key | null | undefined
										) => (
											<ListItem key={index}>
												<Flex
													gap={2}
													alignItems="center"
													justifyContent="space-between"
												>
													<Box>
														<ListIcon as={MdCheckCircle} color="green.500" />
														{referenceVariable} :{value[referenceVariable]}
													</Box>
													<Button
														colorScheme="green"
														leftIcon={<Icon as={IoIosAddCircleOutline} />}
														size="sm"
														onClick={() =>
															handleAddData(value[referenceVariable])
														}
													>
														Pilih
													</Button>
												</Flex>
												<Divider />
											</ListItem>
										)
									)}
								</List>
							</Box>
						)}
					</Box>
				</SimpleGrid>
			) : (
				<NoComponent
					router={router}
					title="Tidak ada referensi data di form ini"
					description={
						<Text mt={2}>
							Klik{' '}
							<Text as="span" fontWeight="bold">
								Stat Testing
							</Text>{' '}
							untuk memulai testing instrument Anda
						</Text>
					}
				/>
			)}
		</Box>
	);
};

export default FormInjection;
