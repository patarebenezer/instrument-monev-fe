import {
	Box,
	Button,
	Divider,
	Icon,
	Menu,
	MenuButton,
	MenuList,
	Table,
	TableContainer,
	Tbody,
	Td,
	Th,
	Thead,
	Tooltip,
	Tr,
	VStack,
} from '@chakra-ui/react';
import { format } from 'date-fns';
import { useAtom } from 'jotai';
import React, { useEffect } from 'react';
import {
	AiFillFileText,
	AiOutlineCloseCircle,
	AiOutlineDownCircle,
} from 'react-icons/ai';
import { BsCheckCircle } from 'react-icons/bs';
import { MdDelete, MdEditNote } from 'react-icons/md';

import { useGetPerjadin } from '@/hooks/perjadin/useGetPerjadin';

import BadgeComponent from '@/components/badge/BadgeComponent';
import CustomPagination from '@/components/pagination/CustomPagination';

import { queryParametersPermohonanAtom } from '@/store/perjadin/permohonan';

const TablePermohonan = () => {
	const [queryParameters, setQueryParameters] = useAtom(
		queryParametersPermohonanAtom
	);

	const { page, perPage } = queryParameters;
	const { data: dataPerjadin, refetch } = useGetPerjadin({
		offset: page * perPage,
	});

	const pageCount =
		dataPerjadin?.data && Math.ceil(dataPerjadin?.totalData / perPage);

	const handlePage = ({ selected }: { selected: number }) => {
		setQueryParameters((previous) => ({ ...previous, page: selected }));
	};

	const arrayDisabledSuratTugas = new Set(['Rencana', 'Dibatalkan']);

	useEffect(() => {
		refetch();
	}, [queryParameters, refetch]);

	return (
		<>
			<TableContainer border="1px" borderColor="gray.200">
				<Table variant="simple">
					<Thead>
						<Tr>
							<Th>No</Th>
							<Th>ID Perjadin</Th>
							<Th>Jenis Program</Th>
							<Th>Tanggal Pendampingan</Th>
							<Th>Status</Th>
							<Th>Surat Tugas / Rekomendasi</Th>
							<Th>Action</Th>
						</Tr>
					</Thead>
					<Tbody>
						{dataPerjadin?.data?.map((data, index) => (
							<Tr key={data.objectId}>
								<Td>{page * perPage + index + 1}</Td>
								<Td>{data.objectId}</Td>
								<Td>{data.jenis_program?.nama}</Td>
								<Td>{format(new Date(data?.start_at?.iso), 'd MMMM yyy')}</Td>
								<Td>
									{data.status?.nama?.includes('Dibatalkan') && (
										<BadgeComponent
											icon={<Icon as={AiOutlineCloseCircle} />}
											text="Dibatalkan"
											color="red"
										/>
									)}
									{data.status?.nama?.includes('Rencana') && (
										<BadgeComponent
											icon={<Icon as={AiFillFileText} />}
											text="Rencana"
											color="yellow"
										/>
									)}
									{data.status?.nama?.includes('Dibayar') && (
										<BadgeComponent
											icon={<Icon as={BsCheckCircle} />}
											text="Dibayar"
											color="green"
										/>
									)}
									{data.status?.nama?.includes('Proses Bayar') && (
										<BadgeComponent
											icon={<Icon as={BsCheckCircle} />}
											text="Proses Bayar"
											color="green"
										/>
									)}
									{data.status?.nama?.includes('Sudah TTE') && (
										<BadgeComponent
											icon={<Icon as={AiFillFileText} />}
											text="Sudah TTE"
											color="green"
										/>
									)}
								</Td>
								<Td>
									<Tooltip
										label="Dokumen tidak lengkap!"
										placement="top"
										isDisabled={!arrayDisabledSuratTugas.has(data.status?.nama)}
										hasArrow
										bg="gray.900"
									>
										<Button
											colorScheme={
												arrayDisabledSuratTugas.has(data.status?.nama)
													? 'gray'
													: 'green'
											}
											size="sm"
											leftIcon={<Icon as={AiFillFileText} />}
											isDisabled={arrayDisabledSuratTugas.has(
												data.status?.nama
											)}
										>
											Surat Tugas
										</Button>
									</Tooltip>
								</Td>
								<Td>
									<Menu>
										<MenuButton
											as={Button}
											rightIcon={<Icon as={AiOutlineDownCircle} />}
											size="sm"
											color="white"
											bgColor="black"
											_hover={{ bg: 'black', opacity: 1 }}
											_active={{ bgColor: 'gray.600' }}
											_focus={{ boxShadow: 'none' }}
										>
											Kelola Instrument
										</MenuButton>
										<MenuList p="4">
											<VStack gap="2">
												<Button
													colorScheme="green"
													w="100%"
													size="sm"
													leftIcon={<Icon as={AiOutlineDownCircle} />}
												>
													Unduh SPD
												</Button>
												<Divider />
												<Button
													colorScheme="green"
													w="100%"
													size="sm"
													leftIcon={<Icon as={MdEditNote} />}
												>
													Edit Perjadin
												</Button>
												<Button
													colorScheme="red"
													w="100%"
													size="sm"
													leftIcon={<Icon as={AiOutlineCloseCircle} />}
												>
													Batalkan
												</Button>
												<Button
													colorScheme="red"
													w="100%"
													size="sm"
													leftIcon={<Icon as={MdDelete} />}
												>
													Hapus
												</Button>
											</VStack>
										</MenuList>
									</Menu>
								</Td>
							</Tr>
						))}
					</Tbody>
				</Table>
			</TableContainer>
			<Box>
				{pageCount !== undefined && dataPerjadin?.data !== undefined && (
					<CustomPagination
						pageCount={pageCount}
						handlePage={handlePage}
						currentPage={page}
						pageSize={perPage}
						totalData={dataPerjadin?.totalData}
					/>
				)}
			</Box>
		</>
	);
};

export default TablePermohonan;
