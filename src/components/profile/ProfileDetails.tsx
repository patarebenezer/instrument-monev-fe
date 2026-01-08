/* eslint-disable unicorn/no-nested-ternary */
import {
	Accordion,
	AccordionButton,
	AccordionIcon,
	AccordionItem,
	AccordionPanel,
	Box,
	Flex,
	Spinner,
	Text,
} from '@chakra-ui/react';
import { useQueryClient } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react';

import { useBiodata } from '@/hooks/biodata/useBiodata';
import { useInstitution } from '@/hooks/biodata/useInstitution';
import { usePNS } from '@/hooks/biodata/usePNS';
import { useGetDataKecamatan } from '@/hooks/utils/useGetDataKecamatan';
import { useGetDataProvinsi } from '@/hooks/utils/useGetDataProvinsi';
import { useGetKabupaten } from '@/hooks/utils/useGetKabupaten';

import AMANForm from '@/components/ts-form/AMANForm';

import {
	instansiSchema,
	InstansiSchemaType,
} from '@/zodSchemas/asalInstansiSchema';
import { SchemaPNS, SchemaPNSType } from '@/zodSchemas/pnsInfoSchema';
import {
	biodataSchema,
	BiodataSchemaType,
} from '@/zodSchemas/profileInfoSchema';

import { Biodata } from '@/types/biodata';

interface ProfileDetailsProps {
	user: Biodata | null;
}

interface OptionMapping {
	label: string;
	value: string;
}

/**
 * Component profile detail
 * @author Adi Nugraha
 *
 * @this Biodata
 * @param {*} {
 * 	user,
 * 	// eslint-disable-next-line sonarjs/cognitive-complexity
 * }
 * @return {*}
 */

const ProfileDetails: React.FC<ProfileDetailsProps> = ({
	user,
	// eslint-disable-next-line sonarjs/cognitive-complexity
}) => {
	const [loadDataUser, setloadDataUser] = useState<boolean>(true);
	const [dataUser, setDataUser] = useState<Biodata | null>(user);

	const { isLoading: loadKabupaten } = useGetKabupaten();
	const { isLoading: loadKecamatan } = useGetDataKecamatan();

	useEffect(() => {
		setDataUser(user);
		if (
			dataUser !== null ||
			loadKabupaten === false ||
			loadKecamatan === false
		) {
			setloadDataUser(false);
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const queryClient = useQueryClient();

	const { mutate: mutationBio } = useBiodata();
	const { mutate: pnsValue } = usePNS();
	const { mutate: instansiValue } = useInstitution();

	const { data: provinceInput } = useGetDataProvinsi();

	function handleBioSubmit(values: BiodataSchemaType) {
		mutationBio(values, {
			onSuccess: async () => {
				return await queryClient.invalidateQueries({
					queryKey: ['get-biodata-user'],
				});
			},
		});
	}

	const handleInstansiSubmit = (values: InstansiSchemaType) => {
		instansiValue(values, {
			onSuccess: async () => {
				return await queryClient.invalidateQueries({
					queryKey: ['get-biodata-user'],
				});
			},
		});
	};

	const handlePNSSubmit = (values: SchemaPNSType) => {
		pnsValue(values, {
			onSuccess: async () => {
				return await queryClient.invalidateQueries({
					queryKey: ['get-biodata-user'],
				});
			},
		});
	};

	return (
		<Accordion
			allowToggle
			defaultIndex={[0]}
			display="flex"
			flexDir="column"
			justifyContent="center"
			alignItems="center"
			textAlign="center"
			minW={['100%']}
		>
			<AccordionItem mb={2} minW={['100%']}>
				<h2>
					<AccordionButton
						w={['100%']}
						rounded="md"
						bg="GreenPrimary.400"
						_hover={{ bg: 'green.500' }}
					>
						<Box as="span" flex="1" textAlign="left">
							<Text fontSize={18} fontWeight={600} color="white">
								Biodata
							</Text>
						</Box>
						<AccordionIcon color="white" />
					</AccordionButton>
				</h2>
				<AccordionPanel pb={4}>
					{loadDataUser === false ? (
						<AMANForm
							schema={biodataSchema}
							onSubmit={handleBioSubmit}
							defaultValues={{
								fullName: dataUser?.fullName,
								nik: dataUser?.nik,
								phone: dataUser?.hp,
								whatsapp: dataUser?.whatsapp,
								gender:
									dataUser?.gender === 'L'
										? { label: 'Laki-Laki', value: 'L' }
										: dataUser?.gender === 'P'
										? { label: 'Perempuan', value: 'P' }
										: {},
								pelakuPerjadin:
									dataUser?.pelakuPerjadin === 'TIK'
										? { label: 'TIK', value: 'TIK' }
										: dataUser?.pelakuPerjadin === 'TIP'
										? { label: 'TIP', value: 'TIP' }
										: dataUser?.pelakuPerjadin === 'TIN'
										? { label: 'TIN', value: 'TIN' }
										: dataUser?.pelakuPerjadin === 'TIM'
										? { label: 'TIM', value: 'TIM' }
										: dataUser?.pelakuPerjadin === 'PMU'
										? { label: 'PMU', value: 'PMU' }
										: dataUser?.pelakuPerjadin === 'PCU'
										? { label: 'PCU', value: 'PCU' }
										: dataUser?.pelakuPerjadin === 'DCU'
										? { label: 'DCU', value: 'DCU' }
										: dataUser?.pelakuPerjadin === 'Non Kemenag'
										? { label: 'Non Kemenag', value: 'Non Kemenag' }
										: dataUser?.pelakuPerjadin === 'Partisipan'
										? { label: 'Partisipan', value: 'Partisipan' }
										: dataUser?.pelakuPerjadin === 'Surveyor'
										? { label: 'Surveyor', value: 'Surveyor' }
										: !!dataUser?.pelakuPerjadin &&
										  dataUser?.pelakuPerjadin.length > 0
										? {
												value: dataUser?.pelakuPerjadin,
												label: 'Lainnya',
										  }
										: {},
								pob: dataUser?.pob,
								dob: dataUser?.dob,
								address: dataUser?.address,
								addministration: { value: dataUser?.provinceCode, label: '' },
							}}
							props={{
								fullName: {
									label: 'Nama Lengkap',
									inputProps: { placeholder: 'Nama Lengkap' },
									isDisabled: true,
								},
								nik: {
									label: 'Nomer Induk Kependudukan',
									isDisabled: true,
								},
								phone: {
									label: 'Nomor Handphone',
									isDisabled: true,
								},
								whatsapp: {
									label: 'Nomor WhatsApp',
									isValidWa: true,
									isDisabled: true,
								},
								gender: {
									label: 'Jenis Kelamin',
									isHalf: true,
									isNotPns: true,
									isDisabled: true,
									options: [
										{
											label: 'Laki-laki',
											value: 'L',
										},
										{
											label: 'Perempuan',
											value: 'P',
										},
									],
								},
								pelakuPerjadin: {
									label: 'Jabatan Pelaku Perjadin',
									isHalf: true,
									isNotPns: true,
									isDisabled: true,
									options: [
										{ label: 'TIK', value: 'TIK' },
										{ label: 'TIP', value: 'TIP' },
										{ label: 'TIN', value: 'TIN' },
										{ label: 'TIM', value: 'TIM' },
										{ label: 'PMU', value: 'PMU' },
										{ label: 'PCU', value: 'PCU' },
										{ label: 'DCU', value: 'DCU' },
										{ label: 'Non Kemenag', value: 'Non Kemenag' },
										{ label: 'Partisipan', value: 'Partisipan' },
										{ label: 'Surveyor', value: 'Surveyor' },
										{
											label: 'Lainnya',
											value: dataUser?.pelakuPerjadin ?? '',
										},
									],
								},
								pob: {
									label: 'Tempat Lahir',
									isDisabled: true,
								},
								dob: {
									label: 'Tanggal Lahir',
									isDate: true,
									isDisabled: true,
								},

								addministration: {
									label: 'Provinsi',
									isDisabled: true,
									options: provinceInput?.map((item: OptionMapping) => {
										return {
											label: item.label,
											value: item.value,
										};
									}) ?? [{ label: '', value: '' }],
								},
								address: {
									label: 'Alamat Lengkap',
									isArea: true,
									isDisabled: true,
								},
							}}
						/>
					) : (
						<Flex justifyContent="center" py={5}>
							<Spinner />
						</Flex>
					)}
				</AccordionPanel>
			</AccordionItem>
			<AccordionItem my={2} minW={['100%']}>
				<h2>
					<AccordionButton
						bg="GreenPrimary.400"
						w={['100%']}
						rounded="md"
						_hover={{ bg: 'green.500' }}
					>
						<Box as="span" flex="1" textAlign="left">
							<Text fontSize={18} fontWeight={600} color="white">
								Asal Instansi & Riwayat Pendidikan
							</Text>
						</Box>
						<AccordionIcon color="white" />
					</AccordionButton>
				</h2>
				<AccordionPanel pb={4}>
					<Text fontSize={15} fontWeight={600} textAlign="start">
						Form Asal Instansi
					</Text>
					{loadDataUser === false ? (
						<AMANForm
							schema={instansiSchema}
							onSubmit={handleInstansiSubmit}
							defaultValues={{
								lastEducation:
									dataUser?.lastEducation === 'SMK'
										? { label: 'SMK', value: 'SMK' }
										: dataUser?.lastEducation === 'SMA'
										? { label: 'SMA', value: 'SMA' }
										: dataUser?.lastEducation === 'MA'
										? { label: 'SMA', value: 'SMA' }
										: dataUser?.lastEducation === 'S1'
										? { label: 'S1', value: 'S1' }
										: dataUser?.lastEducation === 'S2'
										? { label: 'S2', value: 'S1' }
										: dataUser?.lastEducation === 'S3'
										? { label: 'S3', value: 'S1' }
										: {},
								lastMajor: dataUser?.lastMajor,
								institutionName: dataUser?.institutionName,
								jabatanInstitution: dataUser?.jobExperience,
								addressInstitution: dataUser?.institutionAddress,
							}}
							props={{
								lastEducation: {
									label: 'Pendidikan Terakhir',
									isHalf: true,
									isNotPns: true,
									options: [
										{ label: 'SMK', value: 'SMK' },
										{ label: 'SMA', value: 'SMA' },
										{ label: 'MA', value: 'MA' },
										{ label: 'S1', value: 'S1' },
										{ label: 'S2', value: 'S2' },
										{ label: 'S3', value: 'S3' },
									],
									isMostShort: true,
									isDisabled: true,
								},
								lastMajor: {
									label: 'Jurusan Pendidikan Terakhir',
									isDisabled: true,
								},
								institutionName: {
									label: 'Nama Instansi',
									isDisabled: true,
								},
								addressInstitution: {
									label: 'Alamat Instansi',
									isArea: true,
									isDisabled: true,
								},
								jabatanInstitution: {
									label: 'Jabatan',
									isDisabled: true,
								},
							}}
						/>
					) : (
						<Flex justifyContent="center" py={5}>
							<Spinner />
						</Flex>
					)}
				</AccordionPanel>
			</AccordionItem>
			<AccordionItem my={2} minW={['100%']}>
				<h2>
					<AccordionButton
						bg="GreenPrimary.400"
						w={['100%']}
						rounded="md"
						_hover={{ bg: 'green.500' }}
					>
						<Box as="span" flex="1" textAlign="left">
							<Text fontSize={18} fontWeight={600} color="white">
								Data PNS/Non PNS
							</Text>
						</Box>
						<AccordionIcon color="white" />
					</AccordionButton>
				</h2>
				<AccordionPanel pb={4}>
					<Text fontSize={15} fontWeight={600} textAlign="start">
						Form Data PNS/Non PNS
					</Text>
					{loadDataUser === false ? (
						<AMANForm
							schema={SchemaPNS}
							onSubmit={handlePNSSubmit}
							defaultValues={{
								status:
									dataUser?.pns === 0
										? {
												value: '0',
												label: 'NON PNS',
										  }
										: {
												value: '1',
												label: 'PNS',
										  },
								nip: dataUser?.nip,
								pangkat: {
									label: dataUser?.unitPns ?? '',
									value: dataUser?.unitPns ?? '',
								},
								golongan: {
									label: dataUser?.groupPns ?? '',
									value: dataUser?.groupPns ?? '',
								},
								jabatan: dataUser?.positionPns,
							}}
							props={{
								status: {
									label: 'Status',
									isPns: dataUser?.pns,
									isDisabled: true,
									options: [
										{
											value: '2',
											label: 'PPPK',
										},
										{
											value: '1',
											label: 'PNS',
										},
										{
											value: '0',
											label: 'NON PNS',
										},
									],
								},
								nip: {
									label: 'NIP',
									isDisabled: true,
									isValidator: dataUser?.nip_is_verified === 1 ? true : false,
									isPns: dataUser?.pns,
								},
								pangkat: {
									label: 'Pangkat',
									isHalf: true,
									isDisabled: true,
									isPns: dataUser?.pns,
									options: [
										{
											value: 'I A',
											label: 'I A',
										},
										{
											value: 'I B',
											label: 'I B',
										},
										{
											value: 'I C',
											label: 'I C',
										},
										{
											value: 'I D',
											label: 'I D',
										},
										{
											value: 'II A',
											label: 'II A',
										},
										{
											value: 'II B',
											label: 'II B',
										},
										{
											value: 'II C',
											label: 'II C',
										},
										{
											value: 'II D',
											label: 'II D',
										},
										{
											value: 'III A',
											label: 'III A',
										},
										{
											value: 'III B',
											label: 'III B',
										},
										{
											value: 'III C',
											label: 'III C',
										},
										{
											value: 'III D',
											label: 'III D',
										},
										{
											value: 'IV A',
											label: 'IV A',
										},
										{
											value: 'IV B',
											label: 'IV B',
										},
										{
											value: 'IV C',
											label: 'IV C',
										},
										{
											value: 'IV D',
											label: 'IV D',
										},
									],
								},
								golongan: {
									label: 'Golongan',
									isHalf: true,
									isDisabled: true,
									isPns: dataUser?.pns,
									options: [
										{
											value: 'Golongan I',
											label: 'Golongan I',
										},
										{
											value: 'Golongan II',
											label: 'Golongan II',
										},
										{
											value: 'Golongan III',
											label: 'Golongan III',
										},
										{
											value: 'Golongan IV',
											label: 'Golongan IV',
										},
									],
								},
								jabatan: {
									label: 'Jabatan',
								},
							}}
						/>
					) : (
						<Flex justifyContent="center" py={5}>
							<Spinner />
						</Flex>
					)}
				</AccordionPanel>
			</AccordionItem>
		</Accordion>
	);
};

export default ProfileDetails;
