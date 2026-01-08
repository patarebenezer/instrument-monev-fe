import {
	Box,
	Button,
	Divider,
	Flex,
	HStack,
	Icon,
	IconButton,
	Input,
	InputGroup,
	InputLeftElement,
	Table,
	TableContainer,
	Tbody,
	Td,
	Text,
	Th,
	Thead,
	Tr,
} from '@chakra-ui/react';
import { useAtom } from 'jotai';
import React, { useEffect, useState } from 'react';
import { BiSearch } from 'react-icons/bi';
import { BsFillArrowLeftCircleFill } from 'react-icons/bs';
import { FaEdit, FaSave, FaTrash } from 'react-icons/fa';

import { usePostPerjadin } from '@/hooks/perjadin/usePostPerjadin';
import { postSasaranPerjadin } from '@/hooks/perjadin/useSasaranPerjadin';
import { useStatusPerjadin } from '@/hooks/perjadin/useStatusPerjadin';

import ListMadrasah from '@/components/permohonan/ListMadrasah';

import { currentUserAtom } from '@/store/auth';
import { formNewPermohonaAtom } from '@/store/perjadin/permohonan';

type NewPermohonanStep3Props = {
	handleBack: (step: number) => void;
	addStep: () => void;
};

const NewPermohonanStep3 = ({
	handleBack,
	addStep,
}: NewPermohonanStep3Props) => {
	const [searchMadrasah, setSearchMadrasah] = useState<string>('');
	const [showListMadrasah, setShowListMadrasah] = useState<boolean>(false);
	const [isLoadingSubmit, setIsLoadingSubmit] = useState<boolean>(false);

	const [formData, setFormData] = useAtom(formNewPermohonaAtom);
	const [currentUser, _] = useAtom(currentUserAtom);

	const { madrasah, pelaku, statusPerjadin } = formData;

	const handleDelete = (id: string) => {
		const updateDataMadrasah = madrasah.filter((data) => data.objectId !== id);
		setFormData((previous) => ({
			...previous,
			madrasah: updateDataMadrasah,
		}));
	};

	const { mutate: postPerjadin, data: responsePerjadin } = usePostPerjadin();
	const { data: optionsStatusPerjadin } = useStatusPerjadin();

	const submitForm = async () => {
		if (currentUser) {
			setFormData((previous) => ({
				...previous,
				pelaku: currentUser?.idMonev ?? '',
			}));
		}

		if (optionsStatusPerjadin) {
			const dataRencana = optionsStatusPerjadin.find(
				(data) => data.nama === 'Rencana'
			);
			const updateDataRencana = {
				value: dataRencana?.objectId || '',
				label: dataRencana?.nama || '',
			};

			setFormData((previous) => ({
				...previous,
				statusPerjadin: updateDataRencana,
			}));
		}

		if (pelaku && statusPerjadin) {
			setIsLoadingSubmit(true);
			postPerjadin(formData);
		}
	};

	useEffect(() => {
		setShowListMadrasah(!!searchMadrasah);
	}, [searchMadrasah]);

	useEffect(() => {
		if (responsePerjadin?.objectId) {
			postSasaranPerjadin(madrasah, responsePerjadin?.objectId).then(() => {
				setIsLoadingSubmit(false);
				addStep();
			});
		}
	}, [addStep, madrasah, responsePerjadin?.objectId]);

	return (
		<Box m={6}>
			<HStack mb={8}>
				<Button
					variant="ghost"
					onClick={() => handleBack(3)}
					leftIcon={<Icon as={BsFillArrowLeftCircleFill} />}
				>
					<Text>Kembali</Text>
				</Button>
			</HStack>
			<Flex
				alignItems="flex-start"
				justifyContent="center"
				flexDirection="column"
				mx={{ md: '8', sm: 'auto' }}
			>
				<Box w={{ md: '50%', sm: '100%' }}>
					<Text fontSize={{ md: '5xl', sm: '3xl' }} fontWeight={500}>
						Buat Permohonan
					</Text>
					<Text color="gray.600" mb={2}>
						Lengkapi data perjalanan dinas di bawah ini, demi kelancaran
						perjadin anda
					</Text>
					<Divider mb={8} />
				</Box>
				<Text fontSize={{ md: '4xl', sm: '2xl' }} fontWeight={400} mb={6}>
					Tentukan Madrasah
				</Text>
				<InputGroup
					border="1px"
					borderColor="black"
					borderRadius="md"
					borderLeftRadius="lg"
					mb={4}
				>
					<InputLeftElement pointerEvents="none" borderLeftRadius="md">
						<Icon as={BiSearch} color="black" />
					</InputLeftElement>
					<Input
						type="text"
						border="none"
						placeholder="Ketikkan nama madrasah atau NSM disini..."
						borderRightRadius="0"
						value={searchMadrasah}
						onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
							setSearchMadrasah(event.target.value)
						}
					/>
				</InputGroup>
				{showListMadrasah && <ListMadrasah searchMadrasah={searchMadrasah} />}
				<Divider mb={8} />
				<TableContainer border="1px" borderColor="gray.100" mb={6} w="100%">
					<Table variant="simple">
						<Thead>
							<Tr>
								<Th>No</Th>
								<Th>NSM & Nama Madrasah</Th>
								<Th>Alamat</Th>
								<Th>Aksi</Th>
							</Tr>
						</Thead>
						<Tbody>
							{madrasah?.map((data, index) => (
								<Tr key={data.objectId}>
									<Td>{index + 1}</Td>
									<Td>{data.nama}</Td>
									<Td>{data?.alamat ?? '-'}</Td>
									<Td>
										<Flex flexDirection="row">
											<IconButton
												icon={<Icon as={FaEdit} />}
												aria-label="Edit"
												colorScheme="green"
												w="50px"
												size="sm"
												borderRightRadius="0"
											/>
											<IconButton
												icon={<Icon as={FaTrash} />}
												aria-label="Delete"
												colorScheme="red"
												w="50px"
												size="sm"
												borderLeftRadius="0"
												onClick={() => handleDelete(data.objectId)}
											/>
										</Flex>
									</Td>
								</Tr>
							))}
						</Tbody>
					</Table>
				</TableContainer>
				<Button
					w="100%"
					colorScheme="green"
					onClick={submitForm}
					leftIcon={<Icon as={FaSave} size={14} />}
					isLoading={isLoadingSubmit}
					loadingText="Menyimpan Permohonan..."
				>
					Simpan & Ajukan Permohonan
				</Button>
			</Flex>
		</Box>
	);
};

export default NewPermohonanStep3;
