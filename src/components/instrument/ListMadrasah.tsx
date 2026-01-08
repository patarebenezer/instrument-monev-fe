import {
	Button,
	Card,
	CardBody,
	Icon,
	Spinner,
	Table,
	TableContainer,
	Tbody,
	Td,
	Th,
	Thead,
	Tr,
} from '@chakra-ui/react';
import { useAtom } from 'jotai';
import React from 'react';
import { IoIosAddCircleOutline } from 'react-icons/io';

import { useMasterMadrasah } from '@/hooks/perjadin/useMasterMadrasah';

import { formNewPermohonaAtom } from '@/store/perjadin/permohonan';

import {
	formNewPermohonanSchemaType,
	madrasahSchemaType,
} from '@/zodSchemas/perjadin/permohonan';

type ListMadrasahProps = {
	searchMadrasah: string;
};

const ListMadrasah = ({ searchMadrasah }: ListMadrasahProps) => {
	const [formData, setFormData] = useAtom(formNewPermohonaAtom);

	const { data, isLoading } = useMasterMadrasah({ searchMadrasah });

	return (
		<Card w="100%">
			<CardBody>
				{isLoading ? (
					<Spinner />
				) : (
					<TableContainer>
						<Table>
							<Thead>
								<Tr>
									<Th>NSM & Nama Madrasah</Th>
									<Th>Alamat</Th>
									<Th>Aksi</Th>
								</Tr>
							</Thead>
							<Tbody>
								{data?.length
									? data.map((d: madrasahSchemaType) => {
											return (
												<Tr key={d.objectId}>
													<Td>{d.nama}</Td>
													<Td>{d.alamat ?? '-'}</Td>
													<Td>
														<Button
															colorScheme="green"
															leftIcon={<Icon as={IoIosAddCircleOutline} />}
															size="sm"
															onClick={() => {
																const existingData = data.find(
																	(item: madrasahSchemaType) =>
																		item.objectId === d.objectId
																);

																if (existingData) {
																	const isDataExist = formData.madrasah.find(
																		(item: madrasahSchemaType) =>
																			item.objectId === d.objectId
																	);
																	if (isDataExist) {
																		alert('data sudah ditambahkan');
																	} else {
																		setFormData(
																			(
																				previous: formNewPermohonanSchemaType
																			) => ({
																				...previous,
																				madrasah: [
																					...previous.madrasah,
																					existingData,
																				],
																			})
																		);
																	}
																}
															}}
														>
															Tambah
														</Button>
													</Td>
												</Tr>
											);
									  })
									: ''}
							</Tbody>
						</Table>
					</TableContainer>
				)}
			</CardBody>
		</Card>
	);
};

export default ListMadrasah;
