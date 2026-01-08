/* eslint-disable unicorn/no-nested-ternary */
import {
	Box,
	Button,
	ButtonGroup,
	Card,
	Drawer,
	DrawerBody,
	DrawerCloseButton,
	DrawerContent,
	DrawerFooter,
	DrawerHeader,
	DrawerOverlay,
	Editable,
	EditableInput,
	EditablePreview,
	Flex,
	Grid,
	GridItem,
	Icon,
	IconButton,
	Image,
	Input,
	Spinner,
	Table,
	TableContainer,
	Td,
	Th,
	Thead,
	Tooltip,
	Tr,
	useDisclosure,
	useEditableControls,
} from '@chakra-ui/react';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BiCheckCircle, BiPencil, BiXCircle } from 'react-icons/bi';
import {
	MdAddModerator,
	MdArrowForward,
	MdOutlineToken,
	MdSupervisedUserCircle,
} from 'react-icons/md';

import { useInjectRole } from '@/hooks/kuisioner/useInjectRole';
import { useInjectToken } from '@/hooks/kuisioner/useInjectToken';
import { useAppToast } from '@/hooks/utils/useAppToast';

import ModalToken from '@/components/instrument/ModalToken';
import CustomPagination from '@/components/pagination/CustomPagination';

import { apiImonev } from '@/store/api';
import { biodataSelected } from '@/store/biodata';

import { ListDataUserManagement } from '@/types/userManagement';

export const TypeRole = [
	{ label: 'Admin', value: 1 },
	{ label: 'Admin Monev', value: 3 },
	{ label: 'User Monev', value: 2 },
];

const itemsPerPage = 10;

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
				aria-label="approve"
				size="sm"
				bg="transparent"
				icon={<Icon as={BiCheckCircle} />}
				{...getSubmitButtonProps()}
			/>
			<IconButton
				aria-label="close"
				size="sm"
				bg="transparent"
				icon={<Icon as={BiXCircle} />}
				{...getCancelButtonProps()}
			/>
		</ButtonGroup>
	) : (
		<Flex justifyContent="center">
			<IconButton
				aria-label="edit"
				size="sm"
				bg="transparent"
				icon={<Icon as={BiPencil} />}
				{...getEditButtonProps()}
			/>
		</Flex>
	);
}

/**
 * Table User Management
 * @author Adi Nugraha
 *
 * @this {ListDataUserManagement[]}
 *
 */

const TableUserManagement: React.FC<{
	listData: ListDataUserManagement[];
	loading: boolean;
	totalData: number;
	isAdmin: {
		id: string;
		fullName: string;
		email: string;
		nik: string;
		role: number;
		createdAt: string;
		accessToken: string;
	};
}> = ({ isAdmin, listData, loading, totalData }) => {
	const router = useRouter();
	const { successToast, errorToast } = useAppToast();
	const [roleModal, setRoleModal] = useState<boolean>(false);
	const [addToken, setAddToken] = useState<boolean>(false);
	const [showInfo, setShowInfo] = useState<boolean>(false);
	const [isValidBio, setIsValidBio] = useState<boolean>(false);
	const [kodeForm, setKodeForm] = useState<string>('');
	const [valueUserId, setValueUserId] = useState<string>('');
	const { isOpen, onOpen, onClose } = useDisclosure();
	const drawerButton = useRef<null>(null);
	const [bioSelected, setBioSelected] = useAtom(biodataSelected);

	const [currentPage, setCurrentPage] = useState(0);

	const handlePageChange = (selectedPage: { selected: number }) => {
		setCurrentPage(selectedPage.selected);
	};

	const offset = currentPage * itemsPerPage;

	const { mutate: injectToken } = useInjectToken();

	const handleInjectToken = () => {
		injectToken(
			{
				user_id: valueUserId,
				kode_kuisioner: kodeForm,
			},
			{
				onSuccess: () => {
					setAddToken(false);
					router.push('/dashboard');
				},
			}
		);
	};

	const { mutate: injectRole } = useInjectRole();

	const handleInjectRole = () => {
		injectRole(
			{
				user_id: valueUserId,
				role: kodeForm,
			},
			{
				onSuccess: () => {
					setAddToken(false);
					router.push('/dashboard');
				},
			}
		);
	};

	const [provinceCodeSelect, setProvinceCodeSelect] = useState<string>('');
	const [regencyCodeSelect, setRegencyCodeSelect] = useState<string>('');

	const handleShowDetailUser = useCallback(
		(nik: string) => {
			return apiImonev
				.get(`/api/v1/biodata/${nik}`, {
					headers: {
						Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
					},
				})
				.then((reulstData) => {
					const { data: query } = reulstData;

					if (query.data.length > 0) {
						setBioSelected({
							id_biodata_pmp: query.data[0]?.user_id,
							userId: query.data[0].id,
							id: query.data[0]?.id,
							nik: query.data[0]?.nik,
							fullName: query.data[0]?.full_name,
							pob: query.data[0]?.pob,
							dob: query.data[0]?.dob,
							pns: query.data[0]?.pns,
							unitPns: query.data[0]?.unit_pns,
							nip: query.data[0]?.nip,
							hp: query.data[0]?.phone,
							whatsapp: query.data[0]?.whatsapp,
							accountNumber: query.data[0]?.account_number,
							nameOwnerBank: query.data[0]?.name_owner_bank,
							nameBank: query.data[0]?.name_bank,
							npwp: query.data[0]?.npwp,
							address: query.data[0]?.address,
							provinceCode: query.data[0]?.province_code,
							regencyCode: query.data[0]?.regency_code,
							districtCode: query.data[0]?.district_code,
							gender: query.data[0]?.gender,
							villageCode: query.data[0]?.village_code,
							patchAvatar: query.data[0]?.patch_avatar,
							lastEducation: query.data[0]?.last_education,
							lastMajor: query.data[0]?.last_major,
							institutionName: query.data[0]?.institution_name,
							institutionAddress: query.data[0]?.institution_address,
							institutionRegencyCode:
								query.data[0]?.institution_regency_code
									?.toString()
									.replace('ID', '') ?? '',
							jobExperience: query.data[0]?.job_experience,
							groupPns: query.data[0]?.group_pns,
							institution_province_code:
								query.data[0]?.institution_province_code,
							positionPns: query.data[0]?.position_pns,

							pelakuPerjadin: query.data[0]?.pelaku_perjadin,
							jabatan_provinsi_id: query.data[0]?.jabatan_provinsi_id,
							jabatan_kabupaten_id: query.data[0]?.jabatan_kabupaten_id,
							lsp_id: query.data[0]?.lsp_id,
							cabang_bank: query.data[0]?.cabang_bank,
							ttd_pelaku_perjadin: query.data[0]?.ttd_pelaku_perjadin,
							input_by_lms: query.data[0]?.input_by_lms,

							no_telepon_is_verified: query.data[0]?.no_telepon_is_verified,
							nip_is_verified: query.data[0]?.nip_is_verified,
						});
						setProvinceCodeSelect(query.data[0]?.province_code);
						setRegencyCodeSelect(query.data[0]?.regency_code);
						setIsValidBio(true);
					} else {
						setIsValidBio(false);
					}
					onOpen();
				})
				.catch(() => {
					onClose();
				});
		},
		[onClose, onOpen, setBioSelected]
	);

	const [provinceSelected, setProvinceSelected] = useState<string>('');
	const [regencySelected, setRegencySelected] = useState<string>('');

	useEffect(() => {
		if (provinceCodeSelect?.length > 0) {
			apiImonev
				.get(`/api/v1/administation/province/${provinceCodeSelect}`)
				.then((response) => {
					setProvinceSelected(response.data?.data?.name);
					return response.data?.data?.name;
				});
		}

		if (provinceCodeSelect?.length > 0 && regencyCodeSelect?.length > 0) {
			apiImonev
				.get(
					`/api/v1/administation/province/${provinceCodeSelect}/regency/${regencyCodeSelect}`
				)
				.then((response) => {
					setRegencySelected(response.data?.data?.regency_name);
					return response.data?.data?.regency_name;
				});
		}
	}, [provinceCodeSelect, regencyCodeSelect]);

	// eslint-disable-next-line unicorn/consistent-function-scoping
	const getRoleLabel = (role: number) => {
		if (role === 1) {
			return 'Admin';
		} else if (role === 3) {
			return 'Admin Monev';
		} else {
			return 'User';
		}
	};

	// eslint-disable-next-line unicorn/consistent-function-scoping
	const getIconColor = (role: number) => {
		if (role === 1) {
			return 'GreenPrimary.400';
		} else if (role === 3) {
			return 'orange.300';
		} else {
			return 'lightgray';
		}
	};

	return (
		<>
			<TableContainer border="1px" borderColor="gray.200">
				<Table variant="simple">
					<Thead>
						<Tr>
							<Th>No</Th>
							<Th>Role</Th>
							<Th>Full Name</Th>
							<Th>Email</Th>
							<Th>NIK</Th>
							<Th>Token Instrumen</Th>
							<Th>Dibuat Pada </Th>
							{isAdmin?.role === 3 ? null : <Th>Aksi</Th>}
							<Th>Detail</Th>
						</Tr>
						{loading ? (
							<Tr>
								<Td>
									<Spinner />
								</Td>
							</Tr>
						) : (
							<>
								{listData
									?.slice(offset, offset + itemsPerPage)
									// eslint-disable-next-line sonarjs/cognitive-complexity
									.map((data, index) => {
										const roleLabel = getRoleLabel(data?.role);
										const iconColor = getIconColor(data?.role);
										return (
											<Tr key={data.id}>
												<Td h="32">{offset + index + 1}</Td>
												<Td h="32">
													<Tooltip label={roleLabel} placement="top">
														<span>
															<Icon
																as={MdSupervisedUserCircle}
																color={iconColor}
																h={['5', '6', '10', '10']}
																w={['5', '6', '10', '10']}
															/>
														</span>
													</Tooltip>
												</Td>
												<Td h="32">{data?.full_name}</Td>
												<Td h="32">{data?.email}</Td>
												<Td h="32">{data?.nik}</Td>
												{data?.data_token === undefined ? (
													<Td h="32">{null}</Td>
												) : (
													<Td display="flex" w="full" h="32">
														<Grid
															templateColumns="repeat(4, 1fr)"
															gap={2}
															h="auto"
															textAlign="center"
														>
															{data.data_token.map((item) => {
																return (
																	<GridItem
																		key={item?.id}
																		w="100%"
																		h="auto"
																		borderRadius="md"
																	>
																		{item === undefined || null ? null : (
																			<Tooltip
																				label={item?.form_name}
																				placement="top"
																			>
																				<Card
																					px={2}
																					color="white"
																					bg="GreenPrimary.400"
																				>
																					{item?.kode_kuisioner}
																				</Card>
																			</Tooltip>
																		)}
																	</GridItem>
																);
															})}
														</Grid>
													</Td>
												)}
												<Td>
													{new Date(data?.created_at).toLocaleDateString()}
												</Td>
												{isAdmin?.role === 3 ? null : (
													<Td>
														<Box display="flex" flexDir="column" gap={3}>
															<Button
																size="sm"
																bg="black"
																color="white"
																_hover={{ color: 'white' }}
																leftIcon={
																	<Icon as={MdOutlineToken} color="white" />
																}
																onClick={() => {
																	setAddToken(true);
																	setValueUserId(data.id);
																}}
															>
																Inject Token
															</Button>
															<Button
																size="sm"
																bg="GreenPrimary.400"
																color="white"
																_hover={{ color: 'white' }}
																leftIcon={
																	<Icon as={MdAddModerator} color="white" />
																}
																onClick={() => {
																	setValueUserId(data.id);
																	setRoleModal(!roleModal);
																}}
															>
																Ubah Role
															</Button>
														</Box>
													</Td>
												)}
												<Td>
													<IconButton
														bg="transparent"
														aria-label="See Detail"
														icon={
															<Icon
																as={MdArrowForward}
																color="black"
																_hover={{ color: 'green' }}
																h={7}
																w={7}
															/>
														}
														onClick={() => {
															handleShowDetailUser(data?.nik);
															setBioSelected({
																id: data.id,
																nik: data.nik,
																fullName: data.full_name,
															});
														}}
													/>
												</Td>
											</Tr>
										);
									})}
							</>
						)}
					</Thead>
				</Table>
				<CustomPagination
					pageCount={Math.ceil(listData.length / itemsPerPage)}
					handlePage={handlePageChange}
					currentPage={currentPage}
					pageSize={itemsPerPage}
					totalData={totalData}
				/>
			</TableContainer>

			<Drawer
				isOpen={isOpen}
				placement="right"
				onClose={onClose}
				size={['full', 'full', 'md', 'md']}
				finalFocusRef={drawerButton}
			>
				<DrawerOverlay zIndex={999} />
				<DrawerContent zIndex={9999}>
					<DrawerCloseButton />
					<DrawerHeader fontStyle="normal">Detail User</DrawerHeader>

					<DrawerBody>
						<Box display="flex" flexDir="column" w="full">
							{isValidBio ? (
								<Grid
									templateColumns="repeat(5, 1fr)"
									templateRows="repeat(1, 1fr)"
									gap={0}
								>
									<GridItem
										h="36"
										colSpan={5}
										textAlign="center"
										w="full"
										display="flex"
										justifyContent="center"
										alignItems="center"
									>
										<Image
											src={bioSelected?.patchAvatar}
											width={100}
											height={100}
											alt=""
											style={{
												objectFit: 'cover',
												borderRadius: '50%',
												backgroundColor: 'green',
											}}
										/>
									</GridItem>
									<GridItem colSpan={2} h="auto" minH="10">
										Nama Lengkap:
									</GridItem>
									<GridItem h="auto" minH="10" colSpan={3}>
										{bioSelected?.fullName}
									</GridItem>
									<GridItem colSpan={2} h="auto" minH="10">
										Tanggal Lahir
									</GridItem>
									<GridItem h="auto" minH="10" colSpan={3}>
										{new Date(bioSelected?.dob ?? '')
											.toLocaleDateString()
											.toString() ?? 'null'}
									</GridItem>
									<GridItem colSpan={2} h="auto" minH="10">
										User Id
									</GridItem>
									<GridItem h="auto" minH="10" colSpan={3}>
										{bioSelected?.id_biodata_pmp}
									</GridItem>
									<GridItem colSpan={2} h="auto" minH="10">
										NIK
									</GridItem>
									<GridItem h="auto" minH="10" colSpan={3}>
										<Editable
											textAlign="left"
											color="black"
											defaultValue={bioSelected?.nik?.toString()}
											w="full"
											border="0.5px"
											display="flex"
											flexDir="row"
											gap={2}
											alignItems="center"
											px={2}
											fontSize="md"
											isPreviewFocusable={false}
											onSubmit={(submitValue: unknown) => {
												return apiImonev
													.post(
														`/api/v1/account/reset-nik?id=${bioSelected?.id_biodata_pmp}&nik=${submitValue}`,
														{},
														{
															headers: {
																Authorization:
																	'Bearer ' + Cookies.get('monev-token'),
															},
														}
													)
													.then(() => {
														successToast({
															description: 'Berhasil update NIK',
														});
														onClose();
														router.push('/dashboard');
													})
													.catch(() => {
														errorToast({
															description: 'Terjadi kesalahan update NIK',
														});
													});
											}}
										>
											<EditablePreview />
											<Input as={EditableInput} />
											<EditableControls />
										</Editable>
									</GridItem>
									<GridItem colSpan={2} h="auto" minH="10">
										Nomer Handphone
									</GridItem>
									<GridItem h="auto" minH="10" colSpan={3}>
										{bioSelected?.hp}
									</GridItem>
									<GridItem colSpan={2} h="auto" minH="10">
										Provinsi
									</GridItem>
									<GridItem h="auto" minH="10" colSpan={3}>
										{provinceSelected ?? 'null'}
									</GridItem>
									<GridItem colSpan={2} h="auto" minH="10">
										Kabupaten
									</GridItem>
									<GridItem h="auto" minH="10" colSpan={3}>
										{regencySelected ?? 'null'}
									</GridItem>
									<GridItem colSpan={2} h="auto" minH="10">
										Alamat Lengkap
									</GridItem>
									<GridItem h="auto" minH="10" colSpan={3}>
										{bioSelected?.address}
									</GridItem>
									<GridItem colSpan={2} h="auto" minH="10">
										Pelaku Perjadin
									</GridItem>
									<GridItem h="auto" minH="10" colSpan={3}>
										{bioSelected?.pelakuPerjadin ?? 'null'}
									</GridItem>
									<GridItem colSpan={2} h="auto" minH="10">
										Tanda Tangan
									</GridItem>
									<GridItem h="auto" minH="10" colSpan={3}>
										{bioSelected?.ttd_pelaku_perjadin
											? 'Tersedia'
											: 'Tidak Tersedia'}
									</GridItem>
									<GridItem colSpan={2} h="auto" minH="10">
										Status PNS
									</GridItem>
									<GridItem h="auto" minH="10" colSpan={3}>
										{bioSelected?.pns === 0 ? 'Non PNS' : 'PNS'}
									</GridItem>
								</Grid>
							) : (
								<Grid
									templateColumns="repeat(5, 1fr)"
									templateRows="repeat(1, 1fr)"
									gap={0}
								>
									<GridItem
										h="36"
										colSpan={5}
										textAlign="center"
										w="full"
										display="flex"
										justifyContent="center"
										alignItems="center"
									>
										<Image
											src={bioSelected?.patchAvatar}
											width={100}
											height={100}
											alt=""
											style={{
												objectFit: 'cover',
												borderRadius: '50%',
												backgroundColor: 'green',
											}}
										/>
									</GridItem>
									<GridItem colSpan={2} h="auto" minH="10">
										Nama Lengkap:
									</GridItem>
									<GridItem h="auto" minH="10" colSpan={3}>
										{bioSelected?.fullName}
									</GridItem>
									<GridItem colSpan={2} h="auto" minH="10">
										User Id
									</GridItem>
									<GridItem h="auto" minH="10" colSpan={3}>
										{bioSelected?.id}
									</GridItem>
									<GridItem colSpan={2} h="auto" minH="10">
										NIK
									</GridItem>
									<GridItem h="auto" minH="10" colSpan={3}>
										<Editable
											textAlign="left"
											color="black"
											defaultValue={bioSelected?.nik?.toString()}
											w="full"
											border="0.5px"
											display="flex"
											flexDir="row"
											gap={2}
											alignItems="center"
											px={2}
											fontSize="md"
											isPreviewFocusable={false}
											onSubmit={(submitValue: unknown) => {
												return apiImonev
													.post(
														`/api/v1/account/reset-nik?id=${bioSelected?.id}&nik=${submitValue}`,
														{},
														{
															headers: {
																Authorization:
																	'Bearer ' + Cookies.get('monev-token'),
															},
														}
													)
													.then(() => {
														successToast({
															description: 'Berhasil update NIK',
														});
														onClose();
														router.push('/dashboard');
													})
													.catch(() => {
														errorToast({
															description: 'Terjadi kesalahan update NIK',
														});
													});
											}}
										>
											<EditablePreview />
											<Input as={EditableInput} />
											<EditableControls />
										</Editable>
									</GridItem>
								</Grid>
							)}
						</Box>
					</DrawerBody>
					<DrawerFooter>
						<Button variant="outline" mr={3} onClick={onClose}>
							Exit
						</Button>
					</DrawerFooter>
				</DrawerContent>
			</Drawer>

			<ModalToken
				isInjectToken={true}
				idUser={valueUserId}
				addToken={addToken}
				showInfo={showInfo}
				setAddToken={setAddToken}
				setShowInfo={setShowInfo}
				kodeForm={kodeForm}
				setKodeForm={setKodeForm}
				handleAddToken={handleInjectToken}
			/>

			<ModalToken
				isInjectRole={true}
				idUser={valueUserId}
				addToken={roleModal}
				showInfo={showInfo}
				setAddToken={setRoleModal}
				setShowInfo={setShowInfo}
				kodeForm={kodeForm}
				setKodeForm={setKodeForm}
				handleAddToken={handleInjectRole}
			/>
		</>
	);
};

export default TableUserManagement;
