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

import { checkNsm } from '@/hooks/submission/useCheckNsm';
import { getProvinceById } from '@/hooks/submission/useGetProvinceById';
import { getRegencyById } from '@/hooks/submission/useGetRegencyById';
import { useMasterMadrasahByNsm } from '@/hooks/submission/useMasterMadrasah';
import { useAppToast } from '@/hooks/utils/useAppToast';

import {
	instrumentPendampinganResponseAtom,
	kuersionerMonitoringResponseAtom,
	kuersionerMonitoringResponseAtom2,
	kuersionerMonitoringResponseAtom4,
	kuersionerMonitoringResponseAtom5,
	kuersionerMonitoringResponseAtom6,
	kuersionerMonitoringResponseAtom7,
	madrasahSelectedAtom,
} from '@/store/instrument';

type ListMadrasahProps = {
	kodeKuisioner?: string;
	nsm: string;
	debouncedNSM: string;
	editNsm?: boolean;
	haveReference?: boolean;
	isReady: boolean | null;
	setStep: React.Dispatch<React.SetStateAction<number>>;
};

type Madrasah = {
	id?: string;
	nsm?: string;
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

const ListMadrasah = ({
	nsm,
	setStep,
	editNsm,
	debouncedNSM,
}: ListMadrasahProps) => {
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

	const amanUrl = process.env.NEXT_PUBLIC_AMAN_API_URL;
	const url = `${amanUrl}/api/master-madrasah`;

	const { data } = useMasterMadrasahByNsm({
		url,
		nsm,
		debouncedNSM,
		instrumentId,
		reference: JSON.parse(reference?.toString() ?? ''),
	});

	const { errorToast } = useAppToast();

	const handleAddMadrasah = async (nsmId: string) => {
		const dataNsm = await checkNsm(nsmId, instrumentId as string);

		if (dataNsm?.data.length > 0 && mode !== 'edit') {
			errorToast({
				title: 'Data nsm sudah pernah dibuat',
				description: `Status: ${dataNsm?.data[0]?.status}`,
			});
			return;
		}

		const dataSelected = data.find((d: Madrasah) => d.nsm ?? d.NSM === nsmId);

		const {
			nsm,
			NSM,
			nama_lembaga,
			nama_madrasah,
			jenjang,
			Jenjang,
			Status,
			Provinsi,
			status,
			provinsi,
			kota_kab,
			provinsi_id,
			kabupaten_id,
		} = dataSelected as Madrasah;

		/**
		 * @alias flaging_get_nsm_from
		 * @description use populasi NSM for activity BKBA
		 */

		if (provinsi_id && kabupaten_id) {
			const provinsiName = await getProvinceById(
				provinsi_id ?? '',
				provinsi_id.toString().length > 0,
				instrumentId?.toString() ?? ''
			);

			const kabupatenName = await getRegencyById(
				provinsi_id ?? '',
				kabupaten_id ?? '',
				kabupaten_id.toString().length > 0,
				instrumentId?.toString() ?? ''
			);

			if (provinsiName && kabupatenName) {
				if (mode === 'edit' || editNsm === true) {
					if (instrumentId === objectMonitoring.kuesionerMonitoring) {
						setKuesionerMonitoring((previous) => ({
							...previous,
							nsm: nsm ?? '',
							nama_madrasah: nama_lembaga ?? '',
							jenjang_madrasah: jenjang ?? '',
							status_madrasah: status ?? '',
							provinsi_madrasah: provinsiName,
							kabupaten_madrasah: kabupatenName,
							mode: 'edit',
						}));
					}

					/**
					 * @alias nsm_bkba
					 * @description use populasi NSM for activity BKBA
					 */

					if (
						!!instrumentId &&
						['IM02', 'IM08'].includes(instrumentId?.toString())
					) {
						setKuesionerMonitoring2((previous) => ({
							...previous,
							nsm: nsm ?? '',
							nama_madrasah: nama_madrasah ?? '',
							jenjang_madrasah: nama_madrasah?.split(' ')[0] ?? '',
							status_madrasah: status ?? '',
							provinsi_madrasah: provinsiName ?? '',
							kabupaten_madrasah: kabupatenName ?? '',
							mode: 'edit',
						}));
					}

					/**
					 * @alias nsm_bimtek
					 * @description use populasi NSM for activity bimtek
					 */

					if (
						!!instrumentId &&
						['IM03', 'IM04', 'IM07'].includes(instrumentId?.toString())
					) {
						setKuesionerMonitoring3((previous) => ({
							...previous,
							nsm: nsm ?? '',
							nama_madrasah: nama_madrasah ?? '',
							jenjang_madrasah: nama_madrasah?.split(' ')[0] ?? '',
							status_madrasah: status ?? '',
							provinsi_madrasah: provinsi ?? '',
							kabupaten_madrasah: kota_kab ?? '',
							mode: 'edit',
						}));
						setKuesionerMonitoring4((previous) => ({
							...previous,
							nsm: nsm ?? '',
							nama_madrasah: nama_madrasah ?? '',
							jenjang_madrasah: nama_madrasah?.split(' ')[0] ?? '',
							status_madrasah: status ?? '',
							provinsi_madrasah: provinsi ?? '',
							kabupaten_madrasah: kota_kab ?? '',
							mode: 'edit',
						}));
					}

					if (instrumentId === objectMonitoring.kuesionerMonitoring5) {
						setKuesionerMonitoring5((previous) => ({
							...previous,
							nsm: nsm ?? '',
							nama_madrasah: nama_lembaga ?? '',
							jenjang_madrasah: jenjang ?? '',
							status_madrasah: status ?? '',
							provinsi_madrasah: provinsiName,
							kabupaten_madrasah: kabupatenName,
							mode: 'edit',
							jawaban_penerapan_applikasi_emis_5a: '',
							jawaban_penerapan_applikasi_emis_5b: '',
							jawaban_penerapan_applikasi_emis_5c: '',
							jawaban_penerapan_applikasi_emis_5d: '',
							jawaban_penerapan_applikasi_emis_5e: '',
							jawaban_penerapan_applikasi_emis_5f: '',
							jawaban_penerapan_applikasi_emis_5g: '',
							jawaban_penerapan_applikasi_emis_5h: '',
							jawaban_penerapan_applikasi_emis_5i: '',
							jawaban_penerapan_applikasi_emis_5j: '',
							jawaban_penerapan_applikasi_emis_5k: '',
							jawaban_penerapan_applikasi_emis_5l: '',
							jawaban_penerapan_applikasi_emis_5m: '',
							jawaban_penerapan_applikasi_emis_5n: '',
						}));
					}

					if (instrumentId === objectMonitoring.kuesionerMonitoring6) {
						setKuesionerMonitoring6((previous) => ({
							...previous,
							nsm: nsm ?? '',
							nama_madrasah: nama_lembaga ?? '',
							jenjang_madrasah: jenjang ?? '',
							status_madrasah: status ?? '',
							provinsi_madrasah: provinsiName,
							kabupaten_madrasah: kabupatenName,
							mode: 'edit',
						}));
					}

					if (instrumentId === objectEvaluasi.instrumentPendampingan) {
						setInstrumentPendampingan((previous) => ({
							...previous,
							nsm: nsm ?? '',
							nama_madrasah: nama_lembaga ?? '',
							jenjang_madrasah: jenjang ?? '',
							status_madrasah: status ?? '',
							provinsi_madrasah: provinsiName,
							kabupaten_madrasah: kabupatenName,
							mode: 'edit',
						}));
					}
				}

				if (mode === 'create') {
					setMadrasahSelected((previous) => ({
						...previous,
						nsm: nsm ?? NSM ?? '',
						nama_madrasah: nama_lembaga ?? nama_madrasah ?? '',
						jenjang_madrasah:
							jenjang?.length === 0
								? nama_lembaga?.split(' ')[0] ?? ''
								: jenjang ?? '',
						status_madrasah: status ?? '',
						provinsi_madrasah: provinsiName ?? '',
						kabupaten_madrasah: kabupatenName ?? '',
						mode: 'create',
					}));
				}
				setStep(2);
			}
		} else {
			if (mode === 'create') {
				setMadrasahSelected((previous) => ({
					...previous,
					nsm: nsm ?? NSM ?? '',
					nama_madrasah:
						nama_lembaga ??
						nama_madrasah ??
						dataSelected['Nama Madrasah'] ??
						'',
					jenjang: dataSelected?.jenjang ?? Jenjang,
					status: status ?? Status ?? '',
					provinsi: dataSelected.provinsi ?? Provinsi ?? '',
					kabupaten:
						dataSelected.kabupaten ?? dataSelected['Kabupaten/Kota'] ?? '',
					mode: 'create',
				}));
			}

			setStep(2);
		}
	};

	return (
		<Card w="100%">
			{nsm.length <= 4 && data?.length === undefined ? (
				<Flex w="full" minH="20" alignItems="center" justifyContent="center">
					<Spinner />
				</Flex>
			) : (
				<CardBody>
					<TableContainer>
						<Table>
							<Thead>
								<Tr>
									<Th>NSM</Th>
									<Th>Nama Madrasah</Th>
									<Th>Aksi</Th>
								</Tr>
							</Thead>
							<Tbody>
								{data?.length === undefined ? (
									<Tr h="40">
										<Td colSpan={3} h="40" textAlign="center" w="full">
											<Flex
												w="full"
												minH="20"
												alignItems="center"
												justifyContent="center"
											>
												<Spinner />
											</Flex>
										</Td>
									</Tr>
								) : // eslint-disable-next-line unicorn/no-nested-ternary
								data?.length === 0 ? (
									<Tr h="40">
										<Td colSpan={3} h="40" textAlign="center" w="full">
											Tidak Ada Data
										</Td>
									</Tr>
								) : (
									data.map((d: Madrasah) => {
										return (
											<Tr key={d.id ?? d.NSM}>
												<Td>{d.nsm ?? d.NSM}</Td>
												<Td>
													{d.nama_lembaga ??
														d.nama_madrasah ??
														d['Nama Madrasah']}
												</Td>
												<Td>
													<Button
														colorScheme="green"
														leftIcon={<Icon as={IoIosAddCircleOutline} />}
														size="sm"
														onClick={() =>
															handleAddMadrasah(d.nsm ?? d.NSM ?? '')
														}
													>
														Pilih
													</Button>
												</Td>
											</Tr>
										);
									})
								)}
							</Tbody>
						</Table>
					</TableContainer>
				</CardBody>
			)}
		</Card>
	);
};

export default ListMadrasah;
