import {
	Accordion,
	AccordionButton,
	AccordionIcon,
	AccordionItem,
	AccordionPanel,
	Box,
	Button,
	ButtonGroup,
	Editable,
	EditableInput,
	EditablePreview,
	Flex,
	HStack,
	Icon,
	IconButton,
	Input,
	Link,
	SimpleGrid,
	Spinner,
	Table,
	Tbody,
	Td,
	Text,
	Th,
	Thead,
	Tooltip,
	Tr,
	useDisclosure,
	useEditableControls,
} from '@chakra-ui/react';
import { useAtom, useSetAtom } from 'jotai';
import Cookies from 'js-cookie';
import { NextPageContext } from 'next';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import {
	BiInfoCircle,
	BiLink,
	BiPencil,
	BiSave,
	BiTrash,
} from 'react-icons/bi';
import { MdArrowLeft, MdCancel, MdCheck } from 'react-icons/md';

import { useAddIDForm } from '@/hooks/newModel/useAddIDForm';
import { useUpdateDetailReference } from '@/hooks/newModel/useUpdateDetailReference';
import { useUpdateForm } from '@/hooks/newModel/useUpdateForm';

import DrawerCreateFormReference from '@/components/instrument/DrawerCreateFormReference';
import AuthAppLayout from '@/components/layouts/auth/AuthAppLayout';
import AMANForm from '@/components/ts-form/AMANForm';

import { apiImonev } from '@/store/api';
import {
	deleteManageForm,
	editManageForm,
	referenceQuestion,
	selectedCheckbox,
} from '@/store/intrument/form';

import {
	editManagemnetForm2,
	ManagementEditFormSchema2Type,
	ManagementFormSchema2Type,
	managemnetForm2,
} from '@/zodSchemas/loginFormSchema';

import { NewInstrumentInfo } from '@/types/instrument';

function EditableControls() {
	const {
		isEditing,
		getSubmitButtonProps,
		getCancelButtonProps,
		getEditButtonProps,
	} = useEditableControls();

	return isEditing ? (
		<ButtonGroup justifyContent="center" size="sm">
			<IconButton
				size="sm"
				aria-label="yes"
				icon={<Icon as={MdCheck} />}
				{...getSubmitButtonProps()}
			/>
			<IconButton
				size="sm"
				aria-label="no"
				icon={<Icon as={MdCancel} />}
				{...getCancelButtonProps()}
			/>
		</ButtonGroup>
	) : (
		<Flex justifyContent="center">
			<IconButton
				ml={2}
				size="sm"
				aria-label="edit"
				icon={<Icon as={BiPencil} boxSize="5" />}
				{...getEditButtonProps()}
			/>
		</Flex>
	);
}

/**
 * ## Show detail new instrument on step 3
 * purpose :
 * - for add id_form
 * - for add reference file on checkbok
 * - for edit another file on this instrument (header and draft instrument)
 * - if checkbok reference file will popup drawer for add more detail reference
 *
 * @param {{ data: NewInstrumentInfo }} { data }
 * @return {*}
 */

// eslint-disable-next-line sonarjs/cognitive-complexity
const ShowNewInstrumentInfoById = ({ data }: { data: NewInstrumentInfo }) => {
	const router = useRouter();
	const [isEditLayout, setIsEditLayout] = useState(false);
	const [isStatusLayout, setIsStatusLayout] = useState(0);
	const { isOpen, onOpen, onClose } = useDisclosure();
	const setIsDelete = useSetAtom(deleteManageForm);
	const setIsEdit = useSetAtom(editManageForm);
	const [_, setCheckItemInput] = useAtom(selectedCheckbox);
	const { mutate: updateNewForm } = useAddIDForm();
	const { mutate: updateDetailReference } = useUpdateDetailReference();
	const { mutate: updatePhase1 } = useUpdateForm();
	const [isEditReferenceDetail, setIsEditReferenceDetail] = useState(false);
	const [detailReferenceFile, setDetailReferenceFile] =
		useAtom(referenceQuestion);
	const [_updateReference, setUpdateReference] = useState<object>();

	useEffect(() => {
		if (router.query?.isEdit === 'true') {
			setIsEditLayout(true);
		}
		if (router.query?.statusForm !== undefined) {
			setIsStatusLayout(Number.parseInt(router.query?.statusForm.toString()));
		}

		return () => {};
	}, [router.query]);

	const handleDeleteItemReference = (id: number) => {
		const filterData = detailReferenceFile.filter(
			(item) => item.question_number !== id
		);

		setDetailReferenceFile(filterData);
	};

	const handleEditDetailReference = (id: string, reference: object) => {
		updateDetailReference(
			{
				id: id,
				detail_reference: detailReferenceFile,
				data_reference: reference,
			},
			{
				onSuccess: () => {
					setIsEditReferenceDetail(false);
				},
			}
		);
	};

	const handleSubmitIdForm = (value: ManagementFormSchema2Type) => {
		updateNewForm(
			{
				id: value.id,
				id_form: value.id_form,
				id_form_test: value.id_form_test,
				reference_file: detailReferenceFile.length > 0,
				status: 'final',
				step_status: 3,
			},
			{
				onSuccess: () => {
					onClose();
					router.back();
				},
			}
		);
	};

	// eslint-disable-next-line unicorn/consistent-function-scoping
	const handleEditFormPhase1 = (value: ManagementEditFormSchema2Type) => {
		updatePhase1(value, {
			onSuccess: () => {
				onClose();
				router.back();
			},
		});
	};

	useEffect(() => {
		if (!!data.detail_reference && data.reference_file === true) {
			const normalJsonArray = data.detail_reference.map(
				(jsonString) => jsonString
			);

			setDetailReferenceFile(normalJsonArray);
		}

		if (data.detail_reference === null) {
			setDetailReferenceFile([]);
		}

		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [data.detail_reference, data.reference_file]);

	useEffect(() => {
		if (detailReferenceFile.length > 0) {
			setCheckItemInput(true);
		} else {
			setCheckItemInput(false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [detailReferenceFile]);

	return (
		<AuthAppLayout pageTitle="Form Automate" bgColor="GreenPrimary.50">
			<Box w="100%" p={6}>
				{data === undefined ? (
					<Flex flexDir="row" alignItems="center">
						<Box mr={3}>
							<IconButton
								display="hidden"
								variant="outline"
								colorScheme="teal"
								aria-label="Call Sage"
								onClick={() => {
									router.back();
									setIsDelete(false);
									setIsEdit(false);
								}}
								fontSize="20px"
								icon={<Icon as={MdArrowLeft} boxSize="12" />}
							/>
						</Box>
						<Text fontSize={['xl', '3xl']} fontWeight={600} lineHeight="36px">
							Instrument Management
						</Text>
						<Spinner mx={5} />
					</Flex>
				) : (
					<>
						<Flex
							alignItems={['flex-start', 'flex-start', 'center', 'center']}
							justifyContent="flex-start"
							mb="8"
							w="full"
							flexDirection="row"
						>
							<Box mr={3}>
								<IconButton
									variant="ghost"
									colorScheme="black"
									aria-label="Call Sage"
									onClick={() => router.back()}
									fontSize="20px"
									icon={<Icon as={MdArrowLeft} boxSize="12" />}
								/>
							</Box>
							<Text fontSize={['xl', '3xl']} fontWeight={600} lineHeight="36px">
								Instrument Management
							</Text>
						</Flex>
						<Box bg="white" p="4" borderRadius="md" mb="8">
							<Text
								my={1}
								color="GreenPrimary.400"
								fontSize="xl"
								fontWeight="bold"
							>
								Info Form
							</Text>
							<SimpleGrid
								marginLeft={[0, 0, 2, 2]}
								columns={[1, 1, 2, 2]}
								columnGap={1}
								textAlign={['center', 'center', 'start', 'start']}
							>
								<Text my={1} fontWeight="bold">
									ID
								</Text>
								<Text my={1} fontWeight="medium">
									{data.id}
								</Text>
								<Text my={1} fontWeight="bold">
									Nama Form
								</Text>
								<Text my={1} fontWeight="medium">
									{data.name_form}
								</Text>
								<Text my={1} fontWeight="bold">
									Dibuat Oleh
								</Text>
								<Text my={1} fontWeight="medium">
									{data.admin_name}
								</Text>
								<Text my={1} fontWeight="bold">
									Dibuat Pada
								</Text>
								<Text my={1} fontWeight="medium">
									{new Date(data.created_at).toLocaleDateString()}
								</Text>
							</SimpleGrid>
							<SimpleGrid
								marginLeft={[0, 0, 2, 2]}
								textAlign="left"
								columns={[1, 1, 2, 2]}
								spacingX={4}
								mt={4}
								bg="white"
								shadow="md"
							>
								<Button
									textAlign="left"
									as={Link}
									color="black"
									variant="link"
									leftIcon={
										<Icon as={BiLink} boxSize="10" p={2} bg="transparent" />
									}
									href={
										process.env.NEXT_PUBLIC_GOOGLE_API_IMONEV +
										data.path_draft_instrument
									}
									target="_blank"
								>
									<Text fontWeight="medium">Dokument draft instrumen</Text>
								</Button>
								<Button
									textAlign="left"
									as={Link}
									variant="link"
									color="black"
									leftIcon={
										<Icon as={BiLink} boxSize="10" p={2} bg="transparent" />
									}
									href={
										process.env.NEXT_PUBLIC_GOOGLE_API_IMONEV +
										data.path_header_instrument
									}
									target="_blank"
								>
									<Text fontWeight="medium">Dokument file header</Text>
								</Button>
							</SimpleGrid>
						</Box>

						{isEditLayout ? (
							<Box
								bg="white"
								p="4"
								borderRadius="md"
								mb="8"
								px={['2', '2', '10', '10']}
								fontWeight="semibold"
							>
								<Text
									my={1}
									color="GreenPrimary.400"
									fontSize="xl"
									fontWeight="bold"
									py="6"
								>
									Edit Detail Data Pada {data.name_form}
								</Text>
								<Box
									p={8}
									px={['3', '3', '8', '44']}
									bg="white"
									shadow="md"
									mb={8}
								>
									<>
										{isStatusLayout === 1 ? (
											<AMANForm
												schema={editManagemnetForm2}
												onSubmit={handleEditFormPhase1}
												defaultValues={{
													id: data.id,
													form_type: data.form_type,
													name_form: data.name_form,
													status: data.status,
													step_status: data.step_status,
													id_form: data.id_form,
													id_form_test: data.id_form_test,
													path_header_instrument:
														process.env.NEXT_PUBLIC_GOOGLE_API_IMONEV +
														data.path_header_instrument,
												}}
												props={{
													id: {
														label: 'ID',
														isDisabled: true,
													},
													name_form: {
														label: 'Nama instrumen',
														inputProps: {
															placeholder: 'Masukan Nama instrumen',
														},
													},
													form_type: {
														label: 'Kategori Komponen',
														inputProps: { placeholder: 'Kategori instrumen' },
													},
													id_form: {
														label: 'ID JotForm Public',
													},
													id_form_test: {
														label: 'ID JotForm Testing',
													},
													status: {
														label: 'Status instrumen',
														isDisabled: true,
														defaultValue: 'draft',
													},
													step_status: {
														label: 'Status Info',
														isDisabled: true,
													},
													path_header_instrument: {
														label: 'Upload Header Instrument',
														isHeaderInstrument: true,
														initialPreviewImageURL:
															process.env.NEXT_PUBLIC_GOOGLE_API_IMONEV +
															data.path_header_instrument,
													},
												}}
											/>
										) : (
											<AMANForm
												schema={editManagemnetForm2}
												onSubmit={handleEditFormPhase1}
												defaultValues={{
													id: data.id,
													form_type: data.form_type,
													name_form: data.name_form,
													status: data.status,
													id_form: data.id_form,
													id_form_test: data.id_form_test,
													step_status: data.step_status,
												}}
												props={{
													id: {
														label: 'ID',
														isDisabled: true,
													},
													name_form: {
														label: 'Nama instrumen',
														inputProps: {
															placeholder: 'Masukan Nama instrumen',
														},
													},
													form_type: {
														label: 'Kategori Komponen',
														inputProps: { placeholder: 'Kategori instrumen' },
													},
													id_form: {
														label: 'ID JotForm Public',
													},
													id_form_test: {
														label: 'ID JotForm Testing',
													},
													status: {
														label: 'Status instrumen',
														isDisabled: true,
														defaultValue: 'draft',
													},
													step_status: {
														label: 'Status Info',
														isDisabled: true,
													},
													path_header_instrument: {
														label: 'Upload Header Instrument',
														isHeaderInstrument: true,
														initial_name_file: data.path_header_instrument,
														initialPreviewImageURL:
															process.env.NEXT_PUBLIC_GOOGLE_API_IMONEV +
															data.path_header_instrument,
													},
												}}
											/>
										)}
									</>
								</Box>
							</Box>
						) : (
							<>
								<Accordion mb={5} allowToggle>
									<AccordionItem bg="white">
										<AccordionButton>
											<Box
												as="span"
												flex="1"
												textAlign="left"
												fontWeight="bold"
											>
												List Detail Data Referensi
											</Box>
											<AccordionIcon />
										</AccordionButton>
										<AccordionPanel pb={4}>
											<Box maxW="full" overflowX="scroll" fontSize="sm">
												<Table fontWeight="normal">
													{detailReferenceFile.length === 0 ? (
														<Tbody>
															<Tr>
																<Td>
																	<Flex
																		w="full"
																		justifyContent="center"
																		alignItems="center"
																	>
																		<Text fontWeight="bold">
																			Tidak Ada File Referensi
																		</Text>
																	</Flex>
																</Td>
															</Tr>
														</Tbody>
													) : (
														<>
															<Thead fontWeight="bold" bg="GreenPrimary.50">
																<Tr>
																	<Th>No Pertanyaan</Th>
																	<Th>Pertanyaan</Th>
																	<Th>Parameter Pertanyaan</Th>
																	<Th>
																		<Flex>
																			<Text>Referensi Jawaban</Text>
																			<Tooltip
																				label="Nama column pada file yang Anda upload"
																				placement="bottom-end"
																			>
																				<Icon
																					position="relative"
																					as={BiInfoCircle}
																					ml={1}
																				/>
																			</Tooltip>
																		</Flex>
																	</Th>
																	<Th>Action</Th>
																</Tr>
															</Thead>

															{detailReferenceFile.length > 0 &&
																// eslint-disable-next-line sonarjs/cognitive-complexity
																detailReferenceFile.map((item) => (
																	<Tbody key={item.id}>
																		<Tr>
																			<Td>
																				<Editable
																					display="flex"
																					flexDir="row"
																					defaultValue={item.question_number.toString()}
																					fontSize="md"
																					isPreviewFocusable={false}
																					onSubmit={(submitValue: unknown) => {
																						const updatedDetailReferenceFile =
																							detailReferenceFile.map((value) =>
																								value.id === item.id
																									? {
																											...value,
																											question_number:
																												Number.parseInt(
																													submitValue as string,
																													10
																												),
																									  }
																									: value
																							);

																						const currentData =
																							detailReferenceFile.find(
																								(value) => value.id === item.id
																							);

																						if (currentData) {
																							setDetailReferenceFile(
																								updatedDetailReferenceFile
																							);
																							setUpdateReference({
																								question_number: item.id,
																							});
																							setIsEditReferenceDetail(true);
																						}
																					}}
																				>
																					<EditablePreview />
																					<Input as={EditableInput} />
																					<EditableControls />
																				</Editable>
																			</Td>
																			<Td>
																				<Editable
																					display="flex"
																					flexDir="row"
																					defaultValue={item.question_text.toString()}
																					fontSize="md"
																					isPreviewFocusable={false}
																					onSubmit={(submitValue: unknown) => {
																						const currentData =
																							detailReferenceFile.find(
																								(value) => value.id === item.id
																							);
																						if (currentData) {
																							const updatedData = {
																								...currentData,
																								question_text:
																									submitValue as string,
																							};
																							const updatedDetailReferenceFile =
																								detailReferenceFile.map(
																									(value) =>
																										value.id === item.id
																											? updatedData
																											: value
																								);
																							setDetailReferenceFile(
																								updatedDetailReferenceFile
																							);
																							setIsEditReferenceDetail(true);
																						}
																					}}
																				>
																					<EditablePreview />
																					<Input as={EditableInput} />
																					<EditableControls />
																				</Editable>
																			</Td>
																			<Td>
																				<Editable
																					display="flex"
																					flexDir="row"
																					defaultValue={item.unique_params.toString()}
																					fontSize="md"
																					isPreviewFocusable={false}
																					onSubmit={(submitValue: unknown) => {
																						const currentData =
																							detailReferenceFile.find(
																								(value) => value.id === item.id
																							);
																						if (currentData) {
																							const updatedData = {
																								...currentData,
																								unique_params:
																									submitValue as string,
																							};
																							const updatedDetailReferenceFile =
																								detailReferenceFile.map(
																									(value) =>
																										value.id === item.id
																											? updatedData
																											: value
																								);
																							setDetailReferenceFile(
																								updatedDetailReferenceFile
																							);
																							setIsEditReferenceDetail(true);
																						}
																					}}
																				>
																					<EditablePreview />
																					<Input as={EditableInput} />
																					<EditableControls />
																				</Editable>
																			</Td>
																			<Td>
																				<Editable
																					display="flex"
																					flexDir="row"
																					defaultValue={item.column_reference.toString()}
																					fontSize="md"
																					isPreviewFocusable={false}
																					onSubmit={(submitValue: unknown) => {
																						const currentData =
																							detailReferenceFile.find(
																								(value) => value.id === item.id
																							);
																						if (currentData) {
																							const updatedData = {
																								...currentData,
																								column_reference:
																									submitValue as string,
																							};
																							const updatedDetailReferenceFile =
																								detailReferenceFile.map(
																									(value) =>
																										value.id === item.id
																											? updatedData
																											: value
																								);
																							setDetailReferenceFile(
																								updatedDetailReferenceFile
																							);
																							setIsEditReferenceDetail(true);
																						}
																					}}
																				>
																					<EditablePreview />
																					<Input as={EditableInput} />
																					<EditableControls />
																				</Editable>
																			</Td>
																			<Td>
																				<HStack>
																					<IconButton
																						aria-label="delete-referenc"
																						colorScheme="red"
																						size="sm"
																						icon={<Icon as={BiTrash} />}
																						onClick={() =>
																							handleDeleteItemReference(item.id)
																						}
																					/>
																					{isEditReferenceDetail && (
																						<IconButton
																							aria-label="delete-referenc"
																							colorScheme="green"
																							type="submit"
																							size="sm"
																							icon={<Icon as={BiSave} />}
																							onClick={() =>
																								handleEditDetailReference(
																									data.id,
																									{
																										question_number: item.id,
																									}
																								)
																							}
																						/>
																					)}
																				</HStack>
																			</Td>
																		</Tr>
																	</Tbody>
																))}
														</>
													)}
												</Table>
											</Box>
											{detailReferenceFile.length > 0 && (
												<Box
													maxW="full"
													overflowX="scroll"
													fontSize="sm"
													pt={4}
												>
													<Button
														textAlign="left"
														as={Link}
														color="black"
														variant="link"
														leftIcon={
															<Icon
																as={BiLink}
																boxSize="10"
																p={2}
																bg="transparent"
															/>
														}
														href={
															process.env.NEXT_PUBLIC_GOOGLE_API_IMONEV +
															data.path_reference_file
														}
														target="_blank"
													>
														<Text fontWeight="medium">
															Dokument draft file referensi
														</Text>
													</Button>
												</Box>
											)}
										</AccordionPanel>
									</AccordionItem>
								</Accordion>

								<Box
									bg="white"
									p="4"
									borderRadius="md"
									mb="8"
									fontWeight="semibold"
								>
									<Text
										my={1}
										color="GreenPrimary.400"
										fontSize="xl"
										fontWeight="bold"
										py="6"
									>
										Detail Pembuatan Pada Form {data.name_form}
									</Text>
									<Box
										p={8}
										px={['3', '3', '8', '44']}
										bg="white"
										shadow="md"
										mb={8}
									>
										<AMANForm
											schema={managemnetForm2}
											onSubmit={handleSubmitIdForm}
											defaultValues={{
												id: data.id,
												id_form: data.id_form,
												reference_file: data.reference_file ?? false,
												id_form_test: data.id_form_test,
												form_type: data.form_type,
												name_form: data.name_form,
												status: data.status,
												step_status: data.step_status,
												lembaga: data.lembaga,
												form_kode_lembaga: data.form_kode_lembaga,
											}}
											props={{
												id: {
													label: 'ID',
													isDisabled: true,
													isHidden: true,
												},
												id_form: {
													label: 'ID JotForm Public',
												},
												id_form_test: {
													label: 'ID JotForm Testing',
												},
												reference_file: {
													label: 'File Referensi',
													isHaveAnotherPage: true,
													handleOpen: () => onOpen(),
												},
												name_form: {
													label: 'Nama Instrumen',
													inputProps: { placeholder: 'Masukan nama instrumen' },
												},
												lembaga: {
													label: 'Nama Lembaga',
													inputProps: { placeholder: 'Masukan nama lembaga' },
												},
												form_kode_lembaga: {
													label: 'Kode Lembaga',
													inputProps: { placeholder: 'Masukan kode lembaga' },
												},
												form_type: {
													label: 'Kategori Komponen',
													inputProps: { placeholder: 'Kategori instrumen' },
													isDisabled: true,
												},
												status: {
													label: 'Status Instrumen',
													isDisabled: true,
													defaultValue: 'draft',
												},
												step_status: {
													label: 'Status Info',
													isDisabled: true,
												},
											}}
										/>
									</Box>
								</Box>
							</>
						)}
					</>
				)}
			</Box>
			<DrawerCreateFormReference
				data={data}
				isOpen={isOpen}
				onClose={onClose}
			/>
		</AuthAppLayout>
	);
};

ShowNewInstrumentInfoById.getInitialProps = async (
	context: NextPageContext
) => {
	const { query } = context;

	let data;

	try {
		if (query.id !== undefined) {
			await apiImonev
				.get(`/api/v1/form-management/${query.id}`, {
					headers: {
						Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
					},
				})
				.then((response) => {
					data = response.data?.data;
					return response.data?.data;
				});
		}
	} catch {
		data = [];
	}

	return {
		data,
	};
};

export default ShowNewInstrumentInfoById;
