import {
	Badge,
	Box,
	Button,
	Card,
	CardBody,
	CardFooter,
	Flex,
	FormLabel,
	Icon,
	IconButton,
	Input,
	InputGroup,
	InputRightAddon,
	Link,
	SimpleGrid,
	Switch,
	Text,
	Tooltip,
	useDisclosure,
} from '@chakra-ui/react';
import { useSetAtom } from 'jotai';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { MdCircle, MdCopyAll, MdDownload } from 'react-icons/md';

import { useAppToast } from '@/hooks/utils/useAppToast';

import ModalNewForm from '@/components/instrument/ModalNewForm';

import { apiImonev } from '@/store/api';
import {
	handleBodyTextModal,
	handleEventConfirmModal,
	handleTitleModal,
} from '@/store/intrument/form';

import { NewInstrumentInfo, ReferenceQuestionType } from '@/types/instrument';

/**
 * ## Card Management Instrument
 * purpose:
 * - for mapping all automate isntrument
 * - mostly filtering by step_status
 * - all this card has searchable using filter component on main page
 *
 * @param {*} { data, refresh }
 * @return {*}
 */
const CardManagementInstrument: React.FC<{
	data: NewInstrumentInfo[];
	refresh: () => void;
}> = ({ data, refresh }) => {
	const { isOpen, onOpen, onClose } = useDisclosure();
	const { successToast, infoToast, errorToast } = useAppToast();

	const setTitleModal = useSetAtom(handleTitleModal);
	const setBodyModal = useSetAtom(handleBodyTextModal);
	const setIsEventModal = useSetAtom(handleEventConfirmModal);

	const [statusForm, setStatusForm] = useState<number>();
	const [nameFormSelect, setNameFormSelect] = useState<string>();
	const [typeFormSelect, setTypeFormSelect] = useState<string>();
	const [idJotform, setIdJotform] = useState<string>();
	const [idJotformTest, setIdJotformTest] = useState<string>();
	const [idSelect, setIdSelect] = useState<string>();
	const [lembagaName, setLembagaName] = useState<string>();
	const [kodeFormExisting, setkodeFormExisting] = useState<string>();
	const [formKodeLembagaName, setFormKodeLembagaName] = useState<string>();

	const router = useRouter();

	const handleConfirmCreateForm = (status: number, id: string) => {
		setStatusForm(status);
		setIdSelect(id);

		setIsEventModal('confirm');
		setTitleModal('Konfirmasi Pembuatan Form');
		setBodyModal(
			status === 1 ? (
				<Text fontWeight="normal" mb="1rem">
					Apakah Anda sudah membuat form di JOTFORM? Jika belum klik link
					berikut untuk menuju ke aplikasi jotform
					<span>
						<Link
							href="https://www.jotform.com/myforms/"
							target="_blank"
							color="red.400"
						>
							{` Klik Disini`}
						</Link>
					</span>
				</Text>
			) : (
				`Apakah Anda ingin merubah status pembuatan form di JOTFORM?`
			)
		);

		onOpen();
	};

	const handleIDReference = (status: number, id: string) => {
		router.push({
			pathname: `/form/${id}`,
			query: {
				id: id,
			},
		});
	};

	const handleReview = (jotform: string, id: string) => {
		router.push({
			pathname: `/form/jotform/${id}`,
			query: {
				id_form: jotform,
				id_data: id,
			},
		});
	};

	const handleDeleteForm = (id: string, name: string) => {
		setNameFormSelect(name);
		setIdSelect(id);
		setIsEventModal('delete');
		setTitleModal('Konfirmasi Pengahapusan Form');
		setBodyModal(
			<Text>
				Apakah anda yakin ingin menghapus Form <Text as="strong">{name}</Text>?
			</Text>
		);
		onOpen();
	};

	const handleEditForm = (id: string, name: string, status: number) => {
		setNameFormSelect(name);
		setIdSelect(id);
		setStatusForm(status);

		setIsEventModal('edit');
		setTitleModal('Konfirmasi Pengeditan Form');
		setBodyModal(
			<Text>
				Apakah anda yakin ingin mengedit Form <Text as="strong">{name}</Text>?
			</Text>
		);

		onOpen();
	};

	// eslint-disable-next-line sonarjs/no-identical-functions
	const handlePublishForm = (
		id: string,
		name: string,
		type: string,
		status: number,
		idForm: string,
		idFormTest: string,
		lembaga: string,
		kodeLembaga: string,
		kodeForm: string | undefined
	) => {
		setNameFormSelect(name);
		setTypeFormSelect(type);
		setIdSelect(id);
		setStatusForm(status);
		setIdJotform(idForm);
		setIdJotformTest(idFormTest);
		setLembagaName(lembaga);
		setFormKodeLembagaName(kodeLembaga);
		setkodeFormExisting(kodeForm);

		setIsEventModal('publish');
		setTitleModal('Konfirmasi Publish Form');
		setBodyModal(
			<Text>
				Apakah anda yakin ingin mempublikasi Form{' '}
				<Text as="strong">{name}</Text>?{' '}
				<Text fontSize="sm">
					<br /> Note : <br />
					<Text as="strong">
						Initial form akan bersifat Privat (membutuhkan token untuk
						membukanya)
					</Text>
				</Text>
			</Text>
		);

		onOpen();
	};

	// eslint-disable-next-line sonarjs/no-identical-functions
	const handleBackToDraft = (id: string, name: string, status: number) => {
		setNameFormSelect(name);
		setIdSelect(id);
		setStatusForm(status);

		setIsEventModal('to-draft');
		setTitleModal('Konfirmasi Kembali Ke Draft');
		setBodyModal(
			<Text>
				Apakah anda yakin ingin mengubah ke Draf pada Form{' '}
				<Text as="strong">{name}</Text>?
			</Text>
		);

		onOpen();
	};

	// eslint-disable-next-line unicorn/consistent-function-scoping
	const handleGenerateDraftInstrument = async (id: string, path: string) => {
		// eslint-disable-next-line unicorn/prefer-ternary
		if (path === null || path.toString().length === 0) {
			return await apiImonev
				.get(`/api/v1/form-management/generate-draft?id_form=${id}`, {
					headers: {
						Authorization: 'Bearer ' + Cookies.get('monev-token'),
					},
				})
				.then((response) => {
					const newTab = window.open(response.data?.data, '_blank');
					if (newTab) {
						return newTab.focus();
					}
					return successToast({
						description: 'Generated draft berhasil',
					});
				})
				.catch(() => {
					return errorToast({
						description: 'Generated draft gagal',
					});
				})
				.finally(() => {
					refresh();
				});
		} else {
			return errorToast({
				description: 'Draft sudah Terbuat',
			});
		}
	};

	// eslint-disable-next-line unicorn/consistent-function-scoping
	const handleChangeFormPublic = async (id: string, value?: boolean) => {
		const is_public = value === true ? true : false;
		return await apiImonev
			.patch(
				`/api/v1/form-management/to-public/${id}`,
				{
					is_public: !is_public,
				},
				{
					headers: {
						Authorization: 'Bearer ' + Cookies.get('monev-token'),
					},
				}
			)
			.then(() => {
				successToast({
					description: `Berhasil mengupdate form ke ${
						is_public === true ? 'Private' : 'Public'
					}`,
				});
				refresh();
			})
			.catch(() => {
				errorToast({
					description: `Gagal mengupdate form ke ${
						is_public === true ? 'Private' : 'Public'
					}`,
				});
			});
	};

	const handleCopyLink = async (
		form_type: string,
		kode_form: string | undefined,
		detail_reference: ReferenceQuestionType[] | undefined
	) => {
		try {
			const link =
				process.env.NEXT_PUBLIC_BASE_URL +
				'/submission/submit?id_jotform={id}&nama_kuisioner={nama_kuisioner}&form_type=' +
				form_type +
				'&kode_kuisioner=' +
				kode_form +
				`&${
					!!detail_reference &&
					detail_reference
						?.map((value) => `${value.unique_params}={${value.unique_params}}`)
						.join('&')
						.toString()
				}`;
			await navigator.clipboard.writeText(link);
			infoToast({
				description: 'Link berhasil di copy',
			});
		} catch (error) {
			errorToast({
				description: 'Terdapat kesalahan copy link:' + error,
			});
		}
	};

	return (
		<>
			{!!data && data.length > 0 && (
				<>
					{/* eslint-disable-next-line sonarjs/cognitive-complexity */}
					{data.map((item) => (
						<Card
							key={item.id}
							maxW="full"
							w="full"
							h="full"
							bg="white"
							shadow="md"
							p={5}
							position="relative"
						>
							<CardBody>
								<Box
									display="flex"
									justifyContent={[
										'center',
										'center',
										'space-between',
										'space-between',
									]}
									minH="fit-content"
									maxH="fit-content"
									alignItems="center"
									flexDir={['column', 'column', 'row', 'row']}
									gap={3}
								>
									<Text
										minH="fit-content"
										fontWeight="bold"
										fontSize={['xl', '2xl', '2xl', '2xl']}
									>
										{item.name_form}
									</Text>
									<Flex gap={3} minH="fit-content" alignItems="start">
										{[1, 2].includes(item.step_status) ? (
											<Tooltip
												label="Pendaftaran form dalam tahap draft"
												placement="top-end"
												fontSize="x-small"
											>
												<Badge
													rounded="md"
													px={2}
													py={1}
													variant="solid"
													colorScheme="green"
													fontSize="small"
													fontWeight="light"
													display="flex"
													alignItems="center"
													justifyContent="center"
												>
													DRAFT
												</Badge>
											</Tooltip>
										) : // eslint-disable-next-line no-constant-condition, unicorn/no-nested-ternary
										[3, 4].includes(item.step_status) ? (
											<>
												<Tooltip
													label="Pendaftaran form dalam tahap draft"
													placement="top-end"
													fontSize="x-small"
												>
													<Badge
														rounded="md"
														px={2}
														py={1}
														variant="solid"
														colorScheme="red"
														fontSize="small"
														fontWeight="light"
														display="flex"
														border="2px"
														alignItems="center"
														justifyContent="center"
													>
														DRAFT
													</Badge>
												</Tooltip>
												<Tooltip
													label="Lihat dan test hasil form anda dengan klik pada PREVIEW, hasil test yang anda lakukan akan berguna untuk meminialisir kesalahan sebelum form ini tersebar"
													placement="top-end"
													fontSize="x-small"
												>
													<Button
														size="sm"
														rounded="md"
														px={2}
														py={1}
														border="2px"
														variant="solid"
														bg="green.200"
														color="green.600"
														fontSize="small"
														fontWeight="bold"
														onClick={() =>
															handleReview(item.id_form_test, item.id)
														}
														_hover={{
															cursor: 'pointer',
														}}
													>
														PREVIEW
													</Button>
												</Tooltip>
											</>
										) : (
											<>
												<Tooltip
													label="Pendaftaran form sudah terpublikasi, klik kembali ke draft untuk mengedit pengajuan form anda"
													placement="top-end"
													fontSize="x-small"
												>
													<Badge
														rounded="md"
														px={2}
														py={1}
														variant="solid"
														colorScheme="green"
														fontSize="small"
														border="2px"
														fontWeight="light"
														display="flex"
														alignItems="center"
														justifyContent="center"
													>
														PUBLISH
													</Badge>
												</Tooltip>
												<Tooltip
													label="Lihat dan test hasil form anda dengan klik pada PREVIEW, hasil test yang anda lakukan akan berguna untuk meminialisir kesalahan sebelum form ini tersebar"
													placement="top-end"
													fontSize="x-small"
												>
													<Button
														size="sm"
														rounded="md"
														px={2}
														py={1}
														border="2px"
														variant="solid"
														color="green.600"
														bg="green.200"
														fontSize="small"
														onClick={() =>
															handleReview(item.id_form_test, item.id)
														}
														fontWeight="bold"
														_hover={{
															cursor: 'pointer',
														}}
													>
														PREVIEW
													</Button>
												</Tooltip>
											</>
										)}
									</Flex>
								</Box>
								<Box
									w="full"
									minH="auto"
									display="flex"
									flexDir="column"
									rowGap={3}
									pt={4}
								>
									<SimpleGrid
										columns={2}
										w="100%"
										fontSize={['sm', 'sm', 'md', 'md']}
									>
										<Text fontWeight="light">{`Di buat oleh `}</Text>
										<Text fontWeight="bold">{': ' + item.admin_name}</Text>

										<Text fontWeight="light">{`Di buat pada `}</Text>
										<Text fontWeight="bold">
											{': ' + new Date(item.created_at).toLocaleDateString()}
										</Text>

										<Text fontWeight="light">Kode Kuisioner</Text>
										<Text fontWeight="bold">: {item.kode_form}</Text>
										<Text fontWeight="light">Lembaga</Text>
										<Text fontWeight="bold">: {item.lembaga}</Text>
										<Text fontWeight="light">Kode Lembaga</Text>
										<Text fontWeight="bold">: {item.form_kode_lembaga}</Text>

										{!!item.kode_form && item.kode_form?.length > 0 && (
											<>
												<Text fontWeight="light">Link Jotform</Text>
												<InputGroup size="sm" fontWeight="bold">
													<Input
														bg="gray.300"
														isDisabled
														defaultValue={
															process.env.NEXT_PUBLIC_BASE_URL +
															'/submission/submit?id_jotform={id}&nama_kuisioner={nama_kuisioner}&form_type=' +
															item.form_type +
															'&kode_kuisioner=' +
															item.kode_form +
															`&${
																!!item.detail_reference &&
																item.detail_reference
																	?.map(
																		(value) =>
																			`${value.unique_params}={${value.unique_params}}`
																	)
																	.join('&')
																	.toString()
															}`
														}
													/>
													<InputRightAddon
														as={IconButton}
														bg="black"
														display="flex"
														w="fit-content"
														justifyContent="flex-end"
														alignItems="center"
														aria-label="copy-link-url-jotform"
														size="sm"
														color="white"
														_hover={{ color: 'white' }}
														onClick={() => {
															handleCopyLink(
																item.form_type,
																item.kode_form,
																item.detail_reference
															);
														}}
														icon={<Icon as={MdCopyAll} color="white" />}
													/>
												</InputGroup>
											</>
										)}

										<Text fontWeight="light">{`Deskripsi Status `}</Text>
										<Text fontWeight="bold">
											{': ' + item.description_status}
										</Text>
									</SimpleGrid>

									<Button
										textAlign="left"
										display="flex"
										justifyContent="left"
										bg="transparent"
										pl={3}
										borderColor="green.100"
										border="1px"
										leftIcon={
											<Icon
												as={MdCircle}
												color={
													[1, 2, 3, 4, 5].includes(item.step_status)
														? 'green.400'
														: 'gray.300'
												}
												boxSize="6"
												mr={8}
												rounded="full"
											/>
										}
										isDisabled={[5].includes(item.step_status)}
										_hover={{
											bg: [1, 2, 3, 4].includes(item.step_status)
												? 'green.200'
												: 'trasnparent',
											cursor: [1, 2, 3, 4].includes(item.step_status)
												? 'pointer'
												: 'default',
										}}
									>
										1. Detail Form
									</Button>
									<Button
										textAlign="left"
										display="flex"
										justifyContent="left"
										bg="transparent"
										pl={3}
										borderColor="green.100"
										onClick={() =>
											handleConfirmCreateForm(item.step_status, item.id)
										}
										border="1px"
										isDisabled={[0, 5].includes(item.step_status)}
										leftIcon={
											<Icon
												as={MdCircle}
												color={
													[2, 3, 4, 5].includes(item.step_status)
														? 'green.400'
														: 'gray.300'
												}
												boxSize="6"
												mr={8}
												rounded="full"
											/>
										}
										_hover={{
											bg: [2, 3, 4].includes(item.step_status)
												? 'green.200'
												: 'gray.100',
											cursor: [1, 2, 3, 4].includes(item.step_status)
												? 'pointer'
												: 'default',
										}}
									>
										2. Buat Form
									</Button>
									<Button
										textAlign="left"
										display="flex"
										justifyContent="left"
										bg="transparent"
										pl={3}
										borderColor="green.100"
										onClick={() => handleIDReference(item.step_status, item.id)}
										border="1px"
										leftIcon={
											<Icon
												as={MdCircle}
												color={
													[3, 4, 5].includes(item.step_status)
														? 'green.400'
														: 'gray.300'
												}
												boxSize="6"
												mr={8}
												rounded="full"
											/>
										}
										isDisabled={
											[0, 1, 5].includes(item.step_status) ? true : false
										}
										_hover={{
											bg: [3, 4].includes(item.step_status)
												? 'green.200'
												: 'gray.100',
											cursor: [2, 3, 4].includes(item.step_status)
												? 'pointer'
												: 'default',
										}}
									>
										3. Tambah Data Referensi
									</Button>
									<Flex
										borderRadius="md"
										gap={4}
										w="full"
										justifyContent="space-between"
										minH="full"
										minW="full"
										maxW="fit-content"
										alignItems="center"
									>
										<Flex minW="fit-content" maxW="fit-content" gap={2}>
											<Switch
												display="flex"
												alignItems="center"
												id="generate_draft"
												colorScheme="green"
												minH="full"
												isChecked={
													item.path_draft_instrument === null ||
													item.path_draft_instrument.toString().length === 0
														? false
														: true
												}
												onChange={() => {
													handleGenerateDraftInstrument(
														item.id_form,
														item.path_draft_instrument
													);
												}}
											/>
											<FormLabel
												display="flex"
												m={0}
												p={0}
												alignItems="center"
												textAlign="start"
												flex={1}
												color={
													item.path_draft_instrument === null ||
													item.path_draft_instrument.toString().length === 0
														? 'black'
														: 'green'
												}
												minW="fit-content"
												htmlFor="generate_draft"
												fontSize="sm"
												minH="full"
											>
												{item.path_draft_instrument === null ||
												item.path_draft_instrument.toString().length === 0
													? 'Draft Belum Terbuat'
													: 'Draft Sudah Terbuat'}
											</FormLabel>
										</Flex>
										{item.testing_pdf_link !== null && (
											<InputGroup>
												<Input
													defaultValue={item.testing_pdf_link}
													isDisabled
												/>
												<InputRightAddon
													as={IconButton}
													bg="black"
													display="flex"
													w="fit-content"
													justifyContent="flex-end"
													alignItems="center"
													aria-label="copy-link-url-jotform"
													size="sm"
													color="white"
													_hover={{ color: 'white' }}
													onClick={() => {
														location.href = item.testing_pdf_link;
													}}
													icon={<Icon as={MdDownload} color="white" />}
												/>
											</InputGroup>
										)}
									</Flex>
								</Box>
							</CardBody>

							<CardFooter>
								<Box w="full">
									<Flex
										gap={2}
										justifyContent="space-between"
										w="full"
										flexDir={['column', 'column', 'column', 'row']}
										bottom={3}
										left="0"
										right="0"
									>
										{[1, 2].includes(item.step_status) ? (
											<>
												<Button
													w="full"
													bg="green.200"
													color="gray.700"
													_hover={{ bg: 'green.300' }}
													onClick={() => {
														handleEditForm(
															item.id,
															item.name_form,
															item.step_status
														);
													}}
												>
													Edit
												</Button>
												<Button
													w="full"
													colorScheme="red"
													onClick={() =>
														handleDeleteForm(item.id, item.name_form)
													}
												>
													Hapus
												</Button>
											</>
										) : // eslint-disable-next-line unicorn/no-nested-ternary
										item.step_status === 3 ? (
											<>
												<Button
													w="full"
													colorScheme="green"
													onClick={() => {
														handlePublishForm(
															item.id,
															item.name_form,
															item.form_type,
															item.step_status,
															item.id_form,
															item.id_form_test,
															item.lembaga,
															item.form_kode_lembaga,
															item.kode_form
														);
													}}
												>
													Publish
												</Button>
												<Button
													w="full"
													bg="green.200"
													color="gray.700"
													_hover={{ bg: 'green.300' }}
													onClick={() => {
														handleEditForm(
															item.id,
															item.name_form,
															item.step_status
														);
													}}
												>
													Edit
												</Button>
												<Button
													w="full"
													colorScheme="red"
													onClick={() =>
														handleDeleteForm(item.id, item.name_form)
													}
												>
													Hapus
												</Button>
											</>
										) : (
											<>
												<Flex
													borderRadius="md"
													w="full"
													gap={2}
													justifyContent="flex-start"
													minH="full"
													minW="fit-content"
													maxW="fit-content"
													alignItems="center"
												>
													<Tooltip
														placement="top-start"
														mb={2}
														label={
															item.is_public === true
																? 'Form tidak membutuhkan token'
																: 'Form membutuhkan token'
														}
													>
														<Switch
															display="flex"
															alignItems="center"
															id="is_public"
															colorScheme="green"
															minH="full"
															isChecked={item.is_public === true ? true : false}
															onChange={() => {
																handleChangeFormPublic(item.id, item.is_public);
															}}
														/>
													</Tooltip>
													<FormLabel
														display="flex"
														m={0}
														flex={1}
														p={0}
														alignItems="center"
														textAlign="start"
														minW="fit-content"
														maxW="fit-content"
														color={item.is_public === true ? 'green' : 'black'}
														htmlFor="is_public"
														fontSize="sm"
														minH="full"
													>
														{item.is_public === true
															? 'Public Form'
															: 'Private Form'}
													</FormLabel>
												</Flex>

												<Button
													w="full"
													colorScheme="red"
													onClick={() =>
														handleBackToDraft(
															item.id,
															item.name_form,
															item.step_status
														)
													}
												>
													Ubah Ke Draft
												</Button>
											</>
										)}
									</Flex>
								</Box>
							</CardFooter>
						</Card>
					))}
				</>
			)}
			<ModalNewForm
				refresh={refresh}
				idForm={idSelect}
				nameForm={nameFormSelect}
				typeForm={typeFormSelect}
				idJotform={idJotform}
				idJotformTest={idJotformTest}
				onClose={onClose}
				isOpen={isOpen}
				statusForm={statusForm}
				lembagaName={lembagaName}
				kodeLembaga={formKodeLembagaName}
				kodeFormExisting={kodeFormExisting}
			/>
		</>
	);
};

export default CardManagementInstrument;
