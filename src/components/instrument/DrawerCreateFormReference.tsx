/* eslint-disable unicorn/consistent-function-scoping */
import {
	Box,
	Drawer,
	DrawerBody,
	DrawerCloseButton,
	DrawerContent,
	DrawerFooter,
	DrawerHeader,
	DrawerOverlay,
	Flex,
	ListItem,
	Spinner,
	Text,
	UnorderedList,
} from '@chakra-ui/react';
import { useAtomValue } from 'jotai';
import React from 'react';

import { useAddRefereceFile } from '@/hooks/newModel/useAddReferenceFile';

import BannerComponent from '@/components/badge/BannerComponent';
import AMANForm from '@/components/ts-form/AMANForm';

import { loadingReferenceFile } from '@/store/intrument/form';

import {
	managementForm3,
	ManagementFormSchema3Type,
} from '@/zodSchemas/loginFormSchema';

import { NewInstrumentInfo } from '@/types/instrument';

/**
 * ## Drawer Create Form Reference
 * purpose:
 * - to handle file reference on instrument
 * - to handle list of row object of
 * @see managementForm3
 * - trigered from checkbox on reference_file name on main page
 *
 * @param {{
 * 	isOpen: boolean;
 * 	typeInstrument?: { form_type: string }[];
 * 	onClose: () => void;
 * 	refresh: () => void;
 * }} {
 * 	isOpen,
 * 	onClose,
 * }
 * @return {*}
 */

const DrawerCreateFormReference = ({
	data,
	isOpen,
	onClose,
}: {
	data: NewInstrumentInfo;
	isOpen: boolean;
	onClose: () => void;
}) => {
	const loadingDrawer = useAtomValue(loadingReferenceFile);

	const { mutate: createNewModelForm } = useAddRefereceFile();

	const handleSubmitForm = (value: ManagementFormSchema3Type) => {
		createNewModelForm(value, {
			onSuccess: () => {
				onClose();
			},
		});
	};

	return (
		<Drawer isOpen={isOpen} placement="right" size="xl" onClose={onClose}>
			<DrawerOverlay />
			<DrawerContent>
				{loadingDrawer ? (
					<Flex
						align="center"
						justify="center"
						h="full"
						position="fixed"
						top={0}
						left={0}
						width="full"
						backgroundColor="rgba(255, 255, 255, 0.7)"
						zIndex={9999}
					>
						<Box>
							<Spinner m={4} h={16} w={16} />
						</Box>
					</Flex>
				) : (
					<>
						<DrawerCloseButton />
						<DrawerHeader borderBottomWidth="1px">
							Buat File Referensi Instrumen
						</DrawerHeader>

						<DrawerBody>
							<BannerComponent
								marginY={2}
								statusBanner="info"
								title="Perhatian..!"
								description={
									<UnorderedList>
										<ListItem>
											Referensi file hanya bisa di tambahkan untuk{' '}
											<Text as="strong">1 file,</Text> pastikan semua data
											referensi Anda terdapat pada file tersebut
										</ListItem>
										<ListItem>
											Format header file di haruskan mempunyai format:{' '}
											<Text as="strong">huruf kecil semua</Text>,{' '}
											<Text as="strong">tidak mempunyai simbol</Text>,{' '}
											<Text as="strong">spasi di ganti underscore (_)</Text>
										</ListItem>
										<ListItem>
											Mohon untuk periksa data referensi Anda, apakah terdapat
											data administrasi atau tidak dan mohon untuk pastikan juga
											apakah data tersebut merupakan{' '}
											<Text as="strong">Kode Administrasi</Text> atau{' '}
											<Text as="strong">Nama Administasi</Text>, jika pada data
											yang anda sediakan berupa{' '}
											<Text as="strong">Nama Administrasi</Text> kami mewajibkan
											Anda untuk memilih pada pilihan{' '}
											<Text as="strong">[SYSTEM] Provinsi ID</Text> dan{' '}
											<Text as="strong">[SYSTEM] Kabupaten ID</Text> pada bagian{' '}
											<Text as="strong">Referensi Kolom</Text>
										</ListItem>
									</UnorderedList>
								}
							/>
							<AMANForm
								schema={managementForm3}
								onSubmit={handleSubmitForm}
								defaultValues={{
									id: data.id,
									form_type: data.form_type,
									name_form: data.name_form,
									step_status: data.step_status + 1,
								}}
								props={{
									id: {
										label: 'Id',
										isDisabled: true,
										isHidden: true,
									},
									form_type: {
										label: 'Kategori Komponen',
										inputProps: { placeholder: 'Kategori instrumen' },
										isDisabled: true,
										isHidden: true,
									},
									name_form: {
										label: 'Nama instrumen',
										inputProps: { placeholder: 'Masukan Nama instrumen' },
										isDisabled: true,
										isHidden: true,
									},
									step_status: {
										label: '',
										isDisabled: true,
										isHidden: true,
									},
									path_reference_file: {
										label: 'Upload File Referensi',
										isReferenceFile: true,
										defaultNameFile: data.path_reference_file ?? '',
									},
									detail_reference: {
										label: 'List Detail File Referensi',
										selectProps: {
											placeholder: 'Upload file terlebih dahullu',
										},
										options: [{ label: '', value: '' }],
									},
								}}
							/>
						</DrawerBody>

						<DrawerFooter borderTopWidth="1px"></DrawerFooter>
					</>
				)}
			</DrawerContent>
		</Drawer>
	);
};

export default DrawerCreateFormReference;
