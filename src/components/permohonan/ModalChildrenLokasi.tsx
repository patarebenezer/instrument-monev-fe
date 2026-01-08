import { Box, Text } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import React, { useEffect, useState } from 'react';

import { getKabupatenByProvinsi } from '@/hooks/perjadin/useKabupaten';
import { getKecamatanByKabupaten } from '@/hooks/perjadin/useKecamatan';
import { useProvinsi } from '@/hooks/perjadin/useProvinsi';

import SelectOption from '@/components/select/SelectOption';

import { formNewPermohonaAtom } from '@/store/perjadin/permohonan';
type ModalChildrenLokasiProps = {
	accessFor: string;
};

type regionOptions = {
	objectId: string;
	nama: string;
};
const ModalChildrenLokasi = ({ accessFor }: ModalChildrenLokasiProps) => {
	const [formData, setFormData] = useAtom(formNewPermohonaAtom);
	const [optionsKabupaten, setOptionsKabupaten] = useState<regionOptions[]>([]);
	const [optionsKecamatan, setOptionsKecamatan] = useState<regionOptions[]>([]);

	const { data: optionsProvinsi } = useProvinsi();

	const {
		provinsiKedudukan,
		kabupatenKotaKedudukan,
		kecamatanKedudukan,
		provinsiTujuan,
		kabupatenKotaTujuan,
		kecamatanTujuan,
	} = formData;

	const nameProvinsi =
		accessFor === 'tujuan' ? 'provinsiTujuan' : 'provinsiKedudukan';
	const nameKapupaten =
		accessFor === 'tujuan' ? 'kabupatenKotaTujuan' : 'kabupatenKotaKedudukan';
	const nameKecamatan =
		accessFor === 'tujuan' ? 'kecamatanTujuan' : 'kecamatanKedudukan';

	const selectValueProvinsi =
		accessFor === 'tujuan' ? provinsiTujuan : provinsiKedudukan;
	const selectValueKabupaten =
		accessFor === 'tujuan' ? kabupatenKotaTujuan : kabupatenKotaKedudukan;
	const selectValueKecamatan =
		accessFor === 'tujuan' ? kecamatanTujuan : kecamatanKedudukan;

	useEffect(() => {
		const fetchKabupaten = async () => {
			if (selectValueProvinsi?.value) {
				const kabupatenResult = await getKabupatenByProvinsi({
					provinsiId: selectValueProvinsi?.value,
				});

				const convertData = kabupatenResult.map((data) => ({
					objectId: data.objectId,
					nama: data.nama,
				}));

				setOptionsKabupaten(convertData);
			} else {
				setOptionsKabupaten([]);
			}
		};

		fetchKabupaten();
	}, [selectValueProvinsi?.value]);

	useEffect(() => {
		const fetchKecamatan = async () => {
			if (selectValueKabupaten?.value) {
				const kecamatanResult = await getKecamatanByKabupaten({
					kabupatenId: selectValueKabupaten?.value,
				});

				const convertData = kecamatanResult.map((data) => ({
					objectId: data.objectId,
					nama: data.nama,
				}));

				setOptionsKecamatan(convertData);
			} else {
				setOptionsKecamatan([]);
			}
		};

		fetchKecamatan();
	}, [selectValueKabupaten?.value]);
	return (
		<Box>
			<Box mb={4}>
				<Text mb={2} fontWeight="600">
					Provinsi
				</Text>
				<SelectOption
					placeholder="Pilih Provinsi"
					options={optionsProvinsi}
					isMulti={false}
					name={nameProvinsi}
					selectValue={selectValueProvinsi}
					fullWidth={true}
					setValue={setFormData}
				/>
			</Box>

			<Box mb={4}>
				<Text mb={2} fontWeight="600">
					Kabupaten/Kota
				</Text>
				<SelectOption
					placeholder="Pilih Kabupaten/Kota"
					options={optionsKabupaten}
					isMulti={false}
					name={nameKapupaten}
					selectValue={selectValueKabupaten}
					fullWidth={true}
					setValue={setFormData}
				/>
			</Box>

			<Box mb={4}>
				<Text mb={2} fontWeight="600">
					Kecamatan
				</Text>
				<SelectOption
					placeholder="Pilih Kecamatan"
					options={optionsKecamatan}
					isMulti={false}
					name={nameKecamatan}
					selectValue={selectValueKecamatan}
					fullWidth={true}
					setValue={setFormData}
				/>
			</Box>
		</Box>
	);
};

export default ModalChildrenLokasi;
