/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-console */
/* eslint-disable sonarjs/cognitive-complexity */
import {
	Button,
	Card,
	CardBody,
	Flex,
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
import { useAtom, useSetAtom } from 'jotai';
import { useRouter } from 'next/router';
import React from 'react';
import { IoIosAddCircleOutline } from 'react-icons/io';

import { useMasterMadrasahByPokja } from '@/hooks/submission/useMasterPokja';
import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';
import {
	instrumentPendampinganResponseAtom,
	kuersionerMonitoringResponseAtom,
	kuersionerMonitoringResponseAtom2,
	kuersionerMonitoringResponseAtom4,
	kuersionerMonitoringResponseAtom5,
	kuersionerMonitoringResponseAtom6,
	kuersionerMonitoringResponseAtom7,
	madrasahSelectedAtom,
	pokjaSelectedAtom,
} from '@/store/instrument';

type ListMadrasahPokjaProps = {
	kodeKuisioner?: string;
	no_registrasi_pokja: string;
	debouncedPOKJA: string;
	editPokja?: boolean;
	haveReference?: boolean;
	isReadyPokja: boolean | null;
	setStep: React.Dispatch<React.SetStateAction<number>>;
};

type Madrasah = {
	id?: string;
	no_registrasi_pokja?: string;
	nama_lembaga?: string;
	nama_madrasah?: string;
	jenjang?: string;
	status?: string;
	provinsi?: string;
	kota_kab?: string;
	provinsi_id?: string;
	kabupaten_id?: string;
	NSM?: string;
	NPSN?: number;
	'Nama Madrasah'?: string;
	Jenjang?: string;
	Status?: string;
	Alamat?: string;
	Kecamatan?: string;
	Provinsi?: string;
	Longitude?: string;
	Latitude?: string;
	'Desa/Kelurahan'?: string;
	'Kabupaten/Kota'?: string;
};

const objectMonitoring = {
	kuesionerMonitoring: 'IM01',
	kuesionerMonitoring2: 'IM02',
	kuesionerMonitoring5: 'IM05',
	kuesionerMonitoring6: 'IM06',
};

const objectEvaluasi = {
	instrumentPendampingan: 'IE01',
};

const ListMadrasahPokja = ({
	no_registrasi_pokja,
	setStep,
	editPokja,
	debouncedPOKJA,
}: ListMadrasahPokjaProps) => {
	const router = useRouter();
	const { mode, instrumentId, reference } = router.query;
	const [_dataSelectedValue, setMadrasahSelected] =
		useAtom(madrasahSelectedAtom);
	const setKuesionerMonitoring = useSetAtom(kuersionerMonitoringResponseAtom);
	const setKuesionerMonitoring2 = useSetAtom(kuersionerMonitoringResponseAtom2);
	const setKuesionerMonitoring3 = useSetAtom(kuersionerMonitoringResponseAtom4);
	const setKuesionerMonitoring4 = useSetAtom(kuersionerMonitoringResponseAtom5);
	const setKuesionerMonitoring5 = useSetAtom(kuersionerMonitoringResponseAtom6);
	const setKuesionerMonitoring6 = useSetAtom(kuersionerMonitoringResponseAtom7);
	const setInstrumentPendampingan = useSetAtom(
		instrumentPendampinganResponseAtom
	);
	const [initDataPokja, setInitDataPokja] = useAtom(pokjaSelectedAtom);

	const amanUrl = process.env.NEXT_PUBLIC_AMAN_API_URL;
	const url = `${amanUrl}/api/master-madrasah`;
	const { data: initListDataPokja } = useMasterMadrasahByPokja({
		url,
		no_registrasi_pokja,
		debouncedPOKJA,
		instrumentId,
		reference: JSON.parse(reference?.toString() ?? ''),
	});

	const { successToast, errorToast } = useAppToast();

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

	return (
		<Card w="100%" mt={4}>
			{no_registrasi_pokja && !initListDataPokja?.length ? (
				<Flex w="full" minH="20" alignItems="center" justifyContent="center">
					<Spinner />
				</Flex>
			) : (
				initListDataPokja && (
					<CardBody>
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
								{initListDataPokja?.map((data: any) => (
									<Tbody key={data?.id}>
										<Td>{data?.no_registrasi_pokja}</Td>
										<Td>{data?.kelompok_kerja}</Td>
										<Td>{data?.mata_pelajaran}</Td>
										<Td>{data?.jenjang}</Td>
										<Td>{data?.ketua_pokja}</Td>
										<Td>
											<Button
												colorScheme="green"
												leftIcon={<Icon as={IoIosAddCircleOutline} />}
												size="sm"
												onClick={() => {
													setInitDataPokja({
														mata_pelajaran: data?.mata_pelajaran,
														kelompok_kerja: data?.kelompok_kerja,
														jenjang: data?.jenjang,
														ketua_pokja: data?.ketua_pokja,
														no_registrasi_pokja: data?.no_registrasi_pokja,
														jawaban_identitas_pokja_4: data?.provinsi,
														jawaban_identitas_pokja_5: data?.kabupaten,
														id_kab_kota: data.id_kab_kota,
														id_prov: data.id_prov,
													});
													handleCheckDataPokja(data?.no_registrasi_pokja);
												}}
											>
												Pilih
											</Button>
										</Td>
									</Tbody>
								))}
							</Table>
						</TableContainer>
					</CardBody>
				)
			)}
		</Card>
	);
};

export default ListMadrasahPokja;
