import {
	Box,
	Button,
	Center,
	Divider,
	Flex,
	HStack,
	Icon,
	Input,
	Text,
	useDisclosure,
} from '@chakra-ui/react';
import { useAtom } from 'jotai';
import React, { useState } from 'react';
import { BsFillArrowLeftCircleFill } from 'react-icons/bs';

import ModalChildrenLokasi from '@/components/permohonan/ModalChildrenLokasi';
import ModalLokasi from '@/components/permohonan/ModalLokasi';

import { formNewPermohonaAtom } from '@/store/perjadin/permohonan';

import { optionSchemaType } from '@/zodSchemas/perjadin/permohonan';

type NewPermohonanStep1Props = {
	handleBack: (step: number) => void;
	addStep: () => void;
};

const setValue = (data: optionSchemaType | null) => {
	if (data?.label) {
		return data.label + ',';
	}
	return '';
};

const NewPermohonanStep1 = ({
	handleBack,
	addStep,
}: NewPermohonanStep1Props) => {
	const { isOpen, onOpen, onClose } = useDisclosure();
	const [isOpenModal, setIsOpenModal] = useState<boolean>(false);
	const [formData, _] = useAtom(formNewPermohonaAtom);

	const {
		provinsiKedudukan,
		kabupatenKotaKedudukan,
		kecamatanKedudukan,
		provinsiTujuan,
		kabupatenKotaTujuan,
		kecamatanTujuan,
	} = formData;

	const closeModal = () => {
		setIsOpenModal(false);
	};

	const valueKedudukan = ` ${setValue(provinsiKedudukan)} ${setValue(
		kabupatenKotaKedudukan
	)} ${kecamatanKedudukan?.label ?? ''} `;

	const valueTujuan = `${setValue(provinsiTujuan)} ${setValue(
		kabupatenKotaTujuan
	)} ${kecamatanTujuan?.label ?? ''} `;

	return (
		<Box m={6}>
			<HStack mb={8}>
				<Button
					variant="ghost"
					onClick={() => handleBack(1)}
					leftIcon={<Icon as={BsFillArrowLeftCircleFill} />}
				>
					<Text>Kembali</Text>
				</Button>
			</HStack>
			<Flex
				alignItems="flex-start"
				justifyContent="center"
				flexDirection="column"
				ml={{ md: '8', sm: 'auto' }}
				w={{ md: '50%', sm: '100%' }}
			>
				<Center>
					<Text fontSize={{ md: '5xl', sm: '3xl' }} fontWeight={500}>
						Buat Permohonan
					</Text>
				</Center>
				<Text color="gray.600" mb={2}>
					Lengkapi data perjalanan dinas di bawah ini, demi kelancaran perjadin
					anda
				</Text>
				<Divider mb={8} />
				<Text fontSize={{ md: '4xl', sm: '2xl' }} fontWeight={400} mb={6}>
					Tentukan Lokasi
				</Text>
				<Box w="100%" mb={4}>
					<Text fontWeight={600} mb={2}>
						Lokasi Kedudukan
					</Text>
					<Input
						onClick={() => setIsOpenModal(true)}
						placeholder="Pilih Lokasi"
						value={
							valueKedudukan.trim().length > 0
								? valueKedudukan
								: 'Pilih Lokasi Kedudukan'
						}
						isReadOnly
						w="100%"
						border="1px"
						borderRadius="md"
						py={2}
						px={3}
						borderColor="green"
						color="green"
					/>
					<ModalLokasi
						isOpen={isOpenModal}
						onClose={closeModal}
						title="Pilih Lokasi Kedudukan"
					>
						<ModalChildrenLokasi accessFor="kedudukan" />
					</ModalLokasi>
				</Box>

				<Box w="100%" mb={6}>
					<Text fontWeight={600} mb={2}>
						Lokasi Tujuan
					</Text>
					<Input
						onClick={onOpen}
						placeholder="Pilih Lokasi"
						value={
							valueTujuan.trim().length > 0
								? valueTujuan
								: 'Pilih Lokasi Tujuan'
						}
						isReadOnly
						w="100%"
						border="1px"
						borderRadius="md"
						py={2}
						px={3}
						borderColor="green"
						color="green"
					/>
					<ModalLokasi
						isOpen={isOpen}
						onClose={onClose}
						title="Pilih Lokasi Tujuan"
					>
						<ModalChildrenLokasi accessFor="tujuan" />
					</ModalLokasi>
				</Box>

				<Button w="100%" colorScheme="green" onClick={() => addStep()}>
					Berikutnya
				</Button>
			</Flex>
		</Box>
	);
};

export default NewPermohonanStep1;
