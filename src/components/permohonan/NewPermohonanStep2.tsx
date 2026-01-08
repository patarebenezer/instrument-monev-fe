import {
	Alert,
	AlertIcon,
	Box,
	Button,
	Center,
	Divider,
	Flex,
	HStack,
	Icon,
	Text,
	VStack,
} from '@chakra-ui/react';
import { useAtom } from 'jotai';
import React, { useEffect, useState } from 'react';
import {
	BsCircleFill,
	BsFillArrowLeftCircleFill,
	BsFillArrowRightCircleFill,
	BsFillCheckCircleFill,
} from 'react-icons/bs';
import { HiArrowSmRight } from 'react-icons/hi';

import { useJenisPerjadin } from '@/hooks/perjadin/useJenisPerjadin';
import { useJenisProgram } from '@/hooks/perjadin/useJenisProgram';

import CustomDatePicker from '@/components/date-picker/CustomDatePicker';
import CustomTimePicker from '@/components/date-picker/CustomTimePicker';
import SelectOption from '@/components/select/SelectOption';

import { formNewPermohonaAtom } from '@/store/perjadin/permohonan';

import { optionSchemaType } from '@/zodSchemas/perjadin/permohonan';

type NewPermohonanStep2Props = {
	handleBack: (step: number) => void;
	addStep: () => void;
};

type DateType = 'selected' | 'start' | 'end';

const NewPermohonanStep2 = ({
	handleBack,
	addStep,
}: NewPermohonanStep2Props) => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [stayDate, setStayDate] = useState({
		startDate: null,
		isMenuOpenStartDate: false,
		endDate: null,
		isMenuOpenEndDate: false,
	});

	const { data: optionsJenisProgram, isLoading: isLoadingJenisProgram } =
		useJenisProgram();
	const { data: dataPerjadin } = useJenisPerjadin();
	const [formData, setFormData] = useAtom(formNewPermohonaAtom);

	const {
		jenisProgram,
		jenisPerjadin,
		tanggalPerjadinSehari,
		tanggalPerjadinMenginap,
	} = formData;

	const handleTimeChange = (newTime: string | null, type: string) => {
		setFormData((previous) => ({
			...previous,
			tanggalPerjadinSehari: {
				...previous.tanggalPerjadinSehari,
				[type]: newTime,
			},
		}));
	};

	const handleOpenCalendar = (data: boolean, dateType: DateType) => {
		switch (dateType) {
			case 'selected': {
				setIsMenuOpen(data);
				break;
			}
			case 'start': {
				setStayDate((previousState) => ({
					...previousState,
					isMenuOpenStartDate: data,
				}));
				break;
			}

			case 'end': {
				setStayDate((previousState) => ({
					...previousState,
					isMenuOpenEndDate: data,
				}));
				break;
			}
		}
	};

	const handleChange = (date: Date, dateType: DateType) => {
		switch (dateType) {
			case 'selected': {
				setFormData((previous) => ({
					...previous,
					tanggalPerjadinSehari: {
						...previous.tanggalPerjadinSehari,
						tanggal: date,
					},
				}));
				setIsMenuOpen(false);
				break;
			}
			case 'start': {
				setStayDate((previousState) => ({
					...previousState,
					isMenuOpenStartDate: false,
				}));

				setFormData((previous) => ({
					...previous,
					tanggalPerjadinMenginap: {
						...previous.tanggalPerjadinMenginap,
						mulai: date,
					},
				}));

				break;
			}
			case 'end': {
				setStayDate((previousState) => ({
					...previousState,
					isMenuOpenEndDate: false,
				}));

				setFormData((previous) => ({
					...previous,
					tanggalPerjadinMenginap: {
						...previous.tanggalPerjadinMenginap,
						akhir: date,
					},
				}));

				break;
			}
		}
	};

	const handleJenisPerjadin = (dataWaktu: string) => {
		let newData: optionSchemaType;

		if (dataPerjadin) {
			for (const data of dataPerjadin) {
				if (data.nama === dataWaktu) {
					newData = { value: data.objectId, label: data.nama };
				}
			}
		}

		setFormData((previous) => ({
			...previous,
			jenisPerjadin: newData,
		}));
	};

	useEffect(() => {
		if (!jenisPerjadin && dataPerjadin) {
			setFormData((previous) => ({
				...previous,
				jenisPerjadin: {
					value: dataPerjadin[0].objectId,
					label: dataPerjadin[0].nama,
				},
			}));
		}
	}, [dataPerjadin, jenisPerjadin, setFormData]);

	return (
		<Box m={6}>
			<HStack mb={8}>
				<Button
					variant="ghost"
					onClick={() => handleBack(2)}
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
					Detail Program
				</Text>
				<Box w="100%" mb={4}>
					<Text fontWeight={600} mb={2}>
						Pilih Jenis Program
					</Text>
					<SelectOption
						options={optionsJenisProgram}
						isLoading={isLoadingJenisProgram}
						isMulti={false}
						name="jenisProgram"
						selectValue={jenisProgram}
						setValue={setFormData}
						fullWidth
					/>
				</Box>
				<Box w="100%" mb={4}>
					<Text fontWeight={600} mb={2}>
						Pilih Waktu Program
					</Text>
					<HStack gap={4}>
						<Button
							colorScheme={
								jenisPerjadin?.label === 'Sehari' ? 'green' : 'black'
							}
							variant={jenisPerjadin?.label === 'Sehari' ? 'solid' : 'outline'}
							leftIcon={
								jenisPerjadin?.label === 'Sehari' ? (
									<Icon as={BsFillCheckCircleFill} />
								) : (
									<Icon as={BsCircleFill} />
								)
							}
							onClick={() => handleJenisPerjadin('Sehari')}
						>
							Sehari
						</Button>
						<Button
							colorScheme={
								jenisPerjadin?.label === 'Menginap' ? 'green' : 'black'
							}
							variant={
								jenisPerjadin?.label === 'Menginap' ? 'solid' : 'outline'
							}
							leftIcon={
								jenisPerjadin?.label === 'Menginap' ? (
									<Icon as={BsFillCheckCircleFill} />
								) : (
									<Icon as={BsCircleFill} />
								)
							}
							onClick={() => handleJenisPerjadin('Menginap')}
						>
							Menginap
						</Button>
					</HStack>
				</Box>
				<Divider mb={8} />
				<Text fontSize={{ md: '4xl', sm: '2xl' }} fontWeight={400} mb={6}>
					Detail Waktu : {jenisPerjadin?.label}
				</Text>
				<Alert status="info" mb={8}>
					<AlertIcon />
					<Flex justifyContent="flex-start" flexDirection="column">
						<Text fontWeight="700" color="gray.700">
							Informasi
						</Text>
						<Text color="gray.700">
							Uang Harian akan terbayar minimal 8 jam Perjadin
						</Text>
					</Flex>
				</Alert>
				{jenisPerjadin?.label === 'Sehari' && (
					<Box w="100%">
						<Box w={{ md: '50%', sm: '100%' }} mb={4}>
							<Text fontWeight={600} mb={2}>
								Pilih Tanggal
							</Text>
							<CustomDatePicker
								title="Pilih Tanggal"
								selectedDate={tanggalPerjadinSehari.tanggal}
								isMenuOpen={isMenuOpen}
								handleChange={handleChange}
								handleOpenCalender={handleOpenCalendar}
								type="selected"
							/>
						</Box>
						<HStack w="100%" justifyContent="space-between" mb={6}>
							<VStack alignItems="flex-start" w="200px">
								<Text fontWeight={600} mb={2}>
									Jam Mulai
								</Text>
								<CustomTimePicker
									time={tanggalPerjadinSehari.jamMulai}
									handleTimeChange={handleTimeChange}
									type="jamMulai"
								/>
							</VStack>
							<Box w="100px">
								<Center mt="2rem">
									<Icon as={BsFillArrowRightCircleFill} />
								</Center>
							</Box>
							<VStack alignItems="flex-start" w="200px">
								<Text fontWeight={600} mb={2}>
									Jam Selesai
								</Text>
								<CustomTimePicker
									time={tanggalPerjadinSehari.jamSelesai}
									handleTimeChange={handleTimeChange}
									type="jamSelesai"
								/>
							</VStack>
						</HStack>
					</Box>
				)}
				{jenisPerjadin?.label === 'Menginap' && (
					<Box w="100%">
						<Box w="100%" mb={4}>
							<Text fontWeight={600} mb={2}>
								Pilih Tanggal Mulai
							</Text>
							<CustomDatePicker
								title="Pilih Tanggal"
								selectedDate={tanggalPerjadinMenginap.mulai}
								isMenuOpen={stayDate.isMenuOpenStartDate}
								handleChange={handleChange}
								handleOpenCalender={handleOpenCalendar}
								type="start"
							/>
						</Box>
						<Box w="100%" mb={6}>
							<Text fontWeight={600} mb={2}>
								Pilih Tanggal Menginap
							</Text>
							<CustomDatePicker
								title="Pilih Tanggal"
								selectedDate={tanggalPerjadinMenginap.akhir}
								isMenuOpen={stayDate.isMenuOpenEndDate}
								handleChange={handleChange}
								handleOpenCalender={handleOpenCalendar}
								type="end"
							/>
						</Box>
					</Box>
				)}
				<Button
					w="100%"
					colorScheme="green"
					onClick={() => addStep()}
					rightIcon={<Icon as={HiArrowSmRight} />}
				>
					Berikutnya
				</Button>
			</Flex>
		</Box>
	);
};

export default NewPermohonanStep2;
