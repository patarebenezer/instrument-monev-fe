/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable sonarjs/cognitive-complexity */
import {
	Alert,
	AlertIcon,
	Box,
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	Button,
	Card,
	Flex,
	Icon,
	Input,
	Link,
	SimpleGrid,
	Spinner,
	Table,
	TableContainer,
	Tbody,
	Td,
	Text,
	Th,
	Thead,
	Tooltip,
	Tr,
} from '@chakra-ui/react';
import { useAtom, useAtomValue } from 'jotai';
import { useRouter } from 'next/router';
import React, { Suspense, useEffect, useState } from 'react';
import { IoIosAddCircle, IoIosAddCircleOutline } from 'react-icons/io';
import { MdOutlinePictureAsPdf, MdSearch } from 'react-icons/md';

import { getFileDownloadJotform } from '@/hooks/kuisioner/useDownloadBlankInstrument';
import { useAppToast } from '@/hooks/utils/useAppToast';
import { useGetDataProvinsi } from '@/hooks/utils/useGetDataProvinsi';

import BannerComponent from '@/components/badge/BannerComponent';
import FilterInstrument from '@/components/instrument/FilterInstrument';
import TableInstrument from '@/components/instrument/TableInstrument';
import JotFormEmbed from '@/components/jotform/jotform';
import AuthAppLayout from '@/components/layouts/auth/AuthAppLayout';
import ListAdministasi from '@/components/submission/ListAdministrasi';

const ListMadrasah = React.lazy(
	async () => import('@/components/submission/ListMadrasah')
);

const ListMadrasahPokja = React.lazy(
	async () => import('@/components/submission/ListMadrasahPokja')
);

import { IoReload } from 'react-icons/io5';
import { useDebounce } from 'react-use';

import { filterAndSort, SortConfig } from '@/lib/filterAndSort';
import { useUserBiodata } from '@/hooks/biodata/useUserBiodata';
import useGetUserInstrument from '@/hooks/newModel/useGetUserInstrument';

import ListDataPokja from '@/components/submission/ListDataPokja';

import { apiImonev } from '@/store/api';
import {
	detailReferenceValue,
	formNameSelectedAtom,
	kabupatenMonitoring,
	listPokjaAtom,
	madrasahSelectedAtom,
	modeFormAtom,
	pokjaSelectedAtom,
	provinsiMonitoring,
} from '@/store/instrument';
import { InstrumentNewModel } from '@/store/intrument/newModelInstrument';

import { listPokjaSchemaType } from '@/zodSchemas/instrumentSchema';

import { DetailReference } from '@/types/instrument';

interface OptionMapping {
	label: string;
	value: string;
}

/**
 * ## Dynamic Page View, Create, Edit Instrument
 *
 * ### List query params:
 * @this {id} =  IM01, IM02 ..etc
 * @this {name} = monitoring, evaluasi ..etc
 * @this {mode} = view / create / edit
 * @this {flagging} = nsm / no_registrasi_pokja / id_imonev
 */

const DynamicPage = () => {
	const router = useRouter();
	const {
		data: dataInstrument,
		isLoading: loadDataUserInstrument,
		refetch,
		isRefetching,
	} = useGetUserInstrument();
	const {
		id,
		name: typeInstrument,
		from,
		reference,
		mode,
		parameter,
		title: instrumentTitle,
	} = router.query;

	const userData = useUserBiodata();

	const [step, setStep] = useState<number>(1);
	const [nsm, setNsm] = useState<string>('');
	const [debouncedValue, setDebouncedValue] = useState<string>('');
	const [debouncedValuePokja, setDebouncedValuePokja] = useState<string>('');
	const [isReady, cancel] = useDebounce(
		() => {
			if (nsm.length === 0) {
				cancel();
			}
			setDebouncedValue(nsm);
		},
		2000,
		[nsm]
	);

	const [referenceDetail, setReferenceDetail] = useAtom(detailReferenceValue);
	const [initProvinsi, setInitProvinsi] = useAtom(provinsiMonitoring);
	const [initKabupaten, setInitKabupaten] = useAtom(kabupatenMonitoring);
	const [initDataPokja, setInitDataPokja] = useAtom(pokjaSelectedAtom);
	const [initListDataPokja, setInitListDataPokja] = useAtom(listPokjaAtom);
	const [confirmEdit, setConfirmEdit] = useState<boolean>(true);
	const [showListMadrasah, setShowListMadrasah] = useState<boolean>(false);
	const [formId, setFormId] = useState<string>('');
	const [instrumentId, setInstrumentId] = useState<string>('');
	const [haveReference, setHaveReference] = useState<boolean>(false);
	const [editNsm, setEditNsm] = useState<boolean>(false);
	const [editPokja, setEditPokja] = useState<boolean>(false);
	const [editArea, setEditArea] = useState<boolean>(false);
	const { successToast, errorToast } = useAppToast();
	const [searchTerm, setSearchTerm] = useState<string>('');
	const [isDisabledIdImonev, setIsDisabledIdImonev] = useState<boolean>(true);

	const { data: provinceData } = useGetDataProvinsi();

	const title = useAtomValue(formNameSelectedAtom);

	const [modeForm, setModeForm] = useAtom(modeFormAtom);

	const handleTambahClick = async () => {
		if (parameter === nsm) {
			setStep(1);
			setEditArea(false);
			setEditNsm(true);
			setModeForm('create');
			router.push({
				pathname: `/instrument/${typeInstrument}/${id}`,
				query: {
					from,
					formId,
					instrumentId,
					mode: 'create',
					parameter: parameter,
					reference: referenceDetail?.toString(),
				},
			});
		} else {
			setStep(1);
			setEditArea(true);
			setEditNsm(false);
			setModeForm('create');

			router.push({
				pathname: `/instrument/${typeInstrument}/${id}`,
				query: {
					from,
					formId,
					instrumentId,
					mode: 'create',
					parameter: parameter,
					reference: referenceDetail?.toString(),
				},
			});
		}
	};

	const handleNoUpdateNsm = () => {
		setEditNsm(false);
		setEditArea(false);
		setStep(2);
		router.back();
	};

	// eslint-disable-next-line unicorn/consistent-function-scoping
	const upperCaseFirstLetter = (text: string) => {
		let newText = '';
		newText = text === 'create' ? 'tambah' : text;
		return text ? newText[0].toUpperCase() + newText.slice(1) : '';
	};

	useEffect(() => {
		userData;
		setHaveReference(true);
		setShowListMadrasah(!!nsm);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [nsm]);

	useEffect(() => {
		if (!!reference && reference.length > 1) {
			const toStrigify = JSON.stringify(reference.toLocaleString());
			const currentReference = JSON.parse(toStrigify) as DetailReference[];
			setReferenceDetail(currentReference);
		}
		// eslint-disable-next-line unicorn/empty-brace-spaces
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [reference]);

	useEffect(() => {
		if (typeof window !== 'undefined') {
			const parameters = new URLSearchParams(window.location.search);
			const formId = parameters.get('formId') ?? '';
			const instrumentId = parameters.get('instrumentId') ?? '';
			const formModeSetting = parameters.get('mode') ?? '';
			const formNsmSubmition = parameters.get('nsm') ?? '';

			setFormId(formId);
			setInstrumentId(instrumentId);
			setModeForm(formModeSetting);
			if (formNsmSubmition.length > 0) {
				setEditNsm(true);
				setEditArea(false);
			} else {
				setEditNsm(false);
				setEditArea(true);
			}
		}

		// eslint-disable-next-line unicorn/empty-brace-spaces
		return () => {};
	}, [setModeForm]);

	const filterProperties: 'nsm'[] = ['nsm'];

	const sortConfig: SortConfig<InstrumentNewModel> = {
		key: 'nsm',
		direction: 'desc',
	};

	const _dataFilterAndSort = filterAndSort(
		dataInstrument ?? [],
		searchTerm,
		filterProperties,
		sortConfig
	);

	function handleEditForm(nsm: string | string[] | undefined) {
		if (nsm !== undefined && nsm.length > 0) {
			setEditNsm(true);
			setModeForm('edit');
			router.push({
				pathname: `/instrument/${typeInstrument}/${id}`,
				query: {
					formId,
					instrumentId,
					mode: 'edit',
					nsm,
				},
			});
			setConfirmEdit(false);
		} else {
			setEditArea(true);
			setModeForm('edit');
			router.push({
				pathname: `/instrument/${typeInstrument}/${id}`,
				query: {
					formId,
					instrumentId,
					mode: 'edit',
					nsm,
				},
			});
			setConfirmEdit(false);
		}
	}

	const handleAddAddministration = () => {
		setInitProvinsi({
			name: '',
			provinceCode: '',
		});
		setInitKabupaten({
			name: '',
			regencyCode: '',
		});
		setStep(2);
	};

	const [isReadyPokja, cancelPokja] = useDebounce(
		() => {
			if (initDataPokja.no_registrasi_pokja.length === 0) {
				cancelPokja();
			}
			setDebouncedValuePokja(initDataPokja.no_registrasi_pokja);
		},
		2000,
		[initDataPokja.no_registrasi_pokja]
	);

	const handleAddDataPokja = () => {
		if (initDataPokja.no_registrasi_pokja.length === 0) {
			return errorToast({
				description: 'Pencarian data no registrasi pokja anda belum lengkap',
			});
		} else if (initDataPokja.no_registrasi_pokja.length > 3) {
			return errorToast({
				description: 'Pencarian data no registrasi pokja lebih dari 5',
			});
		} else {
			apiImonev
				.post('/api/v1/pokja', {
					...initDataPokja,
					provinsi: initDataPokja.jawaban_identitas_pokja_4,
					kabupaten: initDataPokja.jawaban_identitas_pokja_5,
				})
				.then((response): Promise<listPokjaSchemaType[]> => {
					setInitListDataPokja(response.data?.data);
					return response.data?.data;
				});
			setInitDataPokja({
				ketua_pokja: '',
				kelompok_kerja: '',
				jenjang: '',
				no_registrasi_pokja: '',
				mata_pelajaran: '',
				jawaban_identitas_pokja_4: '',
				jawaban_identitas_pokja_5: '',
				id_kab_kota: '',
				id_prov: '',
			});
		}
	};

	const handleCheckDataPokja = async (nama_ketua: string) => {
		return await apiImonev
			.post(`/api/v1/status/pokja/${nama_ketua}`)
			.then((response) => {
				if (response.data?.data?.length > 0 && mode !== 'edit') {
					setInitDataPokja({
						ketua_pokja: '',
						kelompok_kerja: '',
						jenjang: '',
						mata_pelajaran: '',
						no_registrasi_pokja: '',
						jawaban_identitas_pokja_4: '',
						jawaban_identitas_pokja_5: '',
						id_kab_kota: '',
						id_prov: '',
					});
					errorToast({
						description: 'Data pokja sudah termonitoring',
					});
				} else {
					successToast({
						title: `Data pokja berhasil di daftarkan`,
					});
					setStep(2);
				}
			});
	};

	// eslint-disable-next-line unicorn/consistent-function-scoping
	const colorMode = (mode: string) => {
		return mode === 'create' || mode === 'edit' ? 'green' : 'black';
	};

	const [_dataSelectedValue, setMadrasahSelected] =
		useAtom(madrasahSelectedAtom);

	return (
		<AuthAppLayout pageTitle={instrumentId} bgColor="GreenPrimary.50">
			<Box m={6}>
				<Flex
					alignItems={{ md: 'center', sm: 'flex-start' }}
					justifyContent="space-between"
					mb="4"
					gap={5}
					flexDirection={{ md: 'row', sm: 'column' }}
				>
					<Text fontSize={['xl', '3xl']} fontWeight={500}>
						Form -{' '}
						{instrumentTitle && instrumentTitle.toString().length > 0
							? instrumentTitle.toString()
							: title}
					</Text>
					<Flex flexDir="column" gap={2} w={['full', 'full', '52', '52']}>
						<Button
							leftIcon={<Icon as={IoIosAddCircle} />}
							colorScheme="green"
							isDisabled={loadDataUserInstrument || isRefetching}
							isLoading={loadDataUserInstrument}
							size="sm"
							onClick={handleTambahClick}
						>
							Tambah
						</Button>
						<Button
							leftIcon={<Icon as={IoReload} />}
							colorScheme="blue"
							size="sm"
							isDisabled={isRefetching}
							isLoading={isRefetching}
							loadingText="Retrieving data…"
							onClick={() => refetch()}
						>
							Reload data
						</Button>
						<Tooltip label="Draft Instrumen dalam bentuk PDF">
							<Button
								colorScheme="green"
								size="sm"
								leftIcon={<Icon as={MdOutlinePictureAsPdf} />}
								onClick={() => {
									if (instrumentId !== undefined && instrumentId.length > 0) {
										getFileDownloadJotform(instrumentId.toString());
									}
								}}
							>
								Unduh Instrument
							</Button>
						</Tooltip>
					</Flex>
				</Flex>
				<Box mb={8}>
					<Breadcrumb separator="/" spacing={2}>
						<BreadcrumbItem>
							<BreadcrumbLink
								color={router.pathname === '/instrument' ? 'black' : 'green'}
								fontSize="sm"
								onClick={() => {
									router.push(
										'/instrument/' +
											typeInstrument +
											`?type=${from}&title=${typeInstrument}`
									);
								}}
							>
								Instrument{' '}
								{typeof typeInstrument === 'string' &&
									upperCaseFirstLetter(typeInstrument.replace('_', ' '))}
							</BreadcrumbLink>
						</BreadcrumbItem>

						<BreadcrumbItem
							onClick={() => {
								setEditNsm(false);
								setEditArea(false);
								setModeForm('view');
								router.push({
									pathname: `/instrument/${typeInstrument}/${id}`,
									query: {
										formId,
										instrumentId,
										mode: 'view',
										from,
										parameter,
									},
								});
							}}
						>
							<BreadcrumbLink color={colorMode.toString()} fontSize="sm">
								{instrumentId}
							</BreadcrumbLink>
						</BreadcrumbItem>

						{(modeForm === 'create' || modeForm === 'edit') && (
							<BreadcrumbItem>
								<BreadcrumbLink fontSize="sm">
									{typeof modeForm === 'string' &&
										upperCaseFirstLetter(modeForm)}{' '}
									{upperCaseFirstLetter(title)}
								</BreadcrumbLink>
							</BreadcrumbItem>
						)}
					</Breadcrumb>
				</Box>
				{mode === 'create' ? null : (
					<>
						<Box bg="white" p="4" borderRadius="md" mb="8" shadow="sm">
							<FilterInstrument
								setSearchTerm={setSearchTerm}
								isDetail={false}
							/>
						</Box>
					</>
				)}

				{modeForm === 'edit' && confirmEdit === true && step === 1 && (
					<>
						{parameter === 'no_registrasi_pokja' && (
							<Card mt="2rem">
								<Flex p="2rem" justifyContent="space-between">
									<Text>Apakah ingin mengubah data pokja?</Text>
									<Box>
										<Button
											colorScheme="green"
											mr={2}
											onClick={() => handleEditForm(parameter)}
											w="100px"
										>
											Ya
										</Button>
										<Button onClick={handleNoUpdateNsm} w="100px">
											Tidak
										</Button>
									</Box>
								</Flex>
							</Card>
						)}
						{parameter === 'id_imonev' && (
							<Card mt="2rem">
								<Flex p="2rem" justifyContent="space-between">
									<Text>Apakah ingin mengubah data lokasi monitoring?</Text>
									<Box>
										<Button
											colorScheme="green"
											mr={2}
											onClick={() => handleEditForm(parameter)}
											w="100px"
										>
											Ya
										</Button>
										<Button onClick={handleNoUpdateNsm} w="100px">
											Tidak
										</Button>
									</Box>
								</Flex>
							</Card>
						)}
						{parameter === 'nsm' && (
							<Card mt="2rem">
								<Flex p="2rem" justifyContent="space-between">
									<Text>
										Apakah ingin mengubah data madrasah sasaran pendampingan?
									</Text>
									<Box>
										<Button
											colorScheme="green"
											mr={2}
											onClick={() => handleEditForm(parameter)}
											w="100px"
										>
											Ya
										</Button>
										<Button onClick={handleNoUpdateNsm} w="100px">
											Tidak
										</Button>
									</Box>
								</Flex>
							</Card>
						)}
					</>
				)}

				{/* AUTOMATE FLAGGING */}
				{modeForm === 'create' &&
				['nsm', 'no_registrasi_pokja', 'id_imonev'].includes(
					parameter?.toString().toLowerCase() ?? ''
				) ? (
					<>
						{/* NSM FLAGGING */}
						{parameter?.toString().toLowerCase() === 'nsm' && (
							<>
								<Alert status="warning" mt={2} mb={-4}>
									<AlertIcon />
									Harap klik reload data jika list sasaran tidak muncul
								</Alert>
								{step === 1 && (
									<Card mt="2rem">
										<Box p="2rem">
											<BannerComponent
												statusBanner="info"
												title="Perhatian!"
												description="Harap luangkan waktu untuk mengisi form sampai selesai. Terimakasih!."
											/>
											<Text mb={4} mt={2}>
												Sebelum mengisi form, masukkan terlebih dahulu data
												madrasah sasaran pendampingan, dengan cara input NSM
												pada field di bawah ini
											</Text>
											<Input
												type="text"
												value={nsm}
												onChange={(
													event: React.ChangeEvent<HTMLInputElement>
												) => setNsm(event.target.value)}
												placeholder="Masukkan NSM minimal 5 karakter"
												mb={5}
											/>
											{showListMadrasah && (
												<Suspense
													fallback={
														<Flex justifyContent="center" w="full">
															<Spinner />
														</Flex>
													}
												>
													<ListMadrasah
														haveReference={haveReference}
														debouncedNSM={debouncedValue}
														nsm={nsm}
														isReady={isReady()}
														editNsm={editNsm}
														setStep={setStep}
													/>
												</Suspense>
											)}
										</Box>
									</Card>
								)}
							</>
						)}

						{/* POKJA FLAGGING */}
						{parameter === 'no_registrasi_pokja' && (
							<>
								<Alert status="warning" mt={2} mb={-4}>
									<AlertIcon />
									Harap klik reload data jika list sasaran tidak muncul
								</Alert>
								{step === 1 && (
									<Card mt="2rem">
										<Box p="2rem">
											<ListDataPokja label="Pilih Jenis Pokja" />
											{/* <Button
												w="full"
												my="2"
												size="sm"
												colorScheme="green"
												onClick={handleAddDataPokja}
												leftIcon={<Icon as={MdSearch} />}
											>
												Cari Data
											</Button> */}
											<ListMadrasahPokja
												haveReference={haveReference}
												debouncedPOKJA={debouncedValuePokja}
												no_registrasi_pokja={initDataPokja?.no_registrasi_pokja}
												isReadyPokja={isReadyPokja()}
												editPokja={editPokja}
												setStep={setStep}
											/>
											{initListDataPokja.length > 0 && (
												<TableContainer p={2}>
													<Table>
														<Thead>
															<Tr>
																<Th>No Pokja</Th>
																<Th>Kelompok Kerja</Th>
																<Th>Mata Pelajaran</Th>
																<Th>Jenjang</Th>
																<Th>Nama Ketua Pokja</Th>
																<Th>Aksi</Th>
															</Tr>
														</Thead>
														{initListDataPokja.map((data) => (
															<Tbody key={data.id}>
																<Td>{data.nomor_registrasi_pokja}</Td>
																<Td>{data.kelompok_kerja}</Td>
																<Td>{data.mata_pelajaran}</Td>
																<Td>{data.jenjang}</Td>
																<Td>{data.ketua_pokja}</Td>
																<Td>
																	<Button
																		colorScheme="green"
																		leftIcon={
																			<Icon as={IoIosAddCircleOutline} />
																		}
																		size="sm"
																		onClick={() => {
																			setInitDataPokja({
																				mata_pelajaran: data.mata_pelajaran,
																				kelompok_kerja: data.kelompok_kerja,
																				jenjang: data.jenjang,
																				ketua_pokja: data.ketua_pokja,
																				no_registrasi_pokja:
																					data.nomor_registrasi_pokja,
																				jawaban_identitas_pokja_4:
																					data.provinsi,
																				jawaban_identitas_pokja_5:
																					data.kabupaten,
																				id_kab_kota: data?.id_kab_kota,
																				id_prov: data?.id_prov,
																			});
																			handleCheckDataPokja(
																				data.nomor_registrasi_pokja
																			);
																		}}
																	>
																		Pilih
																	</Button>
																</Td>
															</Tbody>
														))}
													</Table>
												</TableContainer>
											)}
										</Box>
									</Card>
								)}
							</>
						)}

						{/* KEGIATAN FLAGGING */}
						{parameter === 'id_imonev' && (
							<>
								<Alert status="warning" mt={2} mb={-4}>
									<AlertIcon />
									Harap klik reload data jika list sasaran tidak muncul
								</Alert>
								{step === 1 && (
									<Card mt="2rem">
										<Box p="2rem">
											<BannerComponent
												statusBanner="info"
												title="Perhatian!"
												description="Harap luangkan waktu untuk mengisi form sampai selesai. Terimakasih!."
											/>
											<Text mb={4} mt={2}>
												Sebelum mengisi form, masukkan terlebih dahulu data
												administrasi area sasaran monitoring, dengan cara
												mengisi pada kolom dibawah ini
											</Text>
											<ListAdministasi
												isPokja={instrumentId?.toString() === 'IM07'}
												setIsDisabledIdImonev={setIsDisabledIdImonev}
												options={
													provinceData?.map((item: OptionMapping) => {
														return {
															label: item.label,
															value: item.value,
														};
													}) ?? [{ label: '', value: '' }]
												}
												label="Provinsi"
											/>
											{initProvinsi?.provinceCode !== undefined &&
												initKabupaten?.regencyCode !== undefined && (
													<Button
														w="full"
														type="submit"
														my="2"
														isDisabled={
															instrumentId?.toString() === 'IM07'
																? false
																: isDisabledIdImonev
														}
														size="sm"
														colorScheme="green"
														onClick={
															instrumentId?.toString() === 'IM07'
																? handleAddDataPokja
																: handleAddAddministration
														}
														leftIcon={
															instrumentId?.toString() === 'IM07' ? (
																<Icon as={MdSearch} />
															) : (
																<></>
															)
														}
													>
														{instrumentId?.toString() === 'IM07'
															? 'Cari Data'
															: 'Gunakan Administasi'}
													</Button>
												)}
											{instrumentId?.toString() !== 'IM07' && (
												<Box
													fontSize={10}
													fontWeight="semibold"
													color="blackAlpha.600"
												>
													* Jika tombol <strong>Gunakan Administasi</strong>{' '}
													tetap tidak aktif, kembali ke{' '}
													<Link
														href="/imonev/dashboard"
														textDecoration="underline"
														color="red.300"
													>
														Dashboard
													</Link>
												</Box>
											)}
										</Box>
									</Card>
								)}
							</>
						)}
					</>
				) : null}

				{modeForm === 'view' && (
					<SimpleGrid columns={1} bg="white" p="4" borderRadius="md">
						<TableInstrument
							id={id}
							handleTambahComponent={handleTambahClick}
						/>
					</SimpleGrid>
				)}

				{(modeForm === 'create' || modeForm === 'edit') && step === 2 && (
					// <JotFormAutomateEmbed
					// 	data={dataInstrument ?? []}
					// 	selectedData={_dataSelectedValue ?? []}
					// 	key={step}
					// 	id={id}
					// 	onChangeField={() => {}}
					// />
					<JotFormEmbed
						id={formId ?? ''}
						editNsm={editNsm}
						editArea={editArea}
					/>
				)}
			</Box>
		</AuthAppLayout>
	);
};

export default DynamicPage;
