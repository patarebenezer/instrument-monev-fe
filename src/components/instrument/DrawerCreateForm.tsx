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
import { useAtom, useAtomValue } from 'jotai';
import React, { useCallback, useEffect } from 'react';

import { useNewModelForm } from '@/hooks/newModel/useNewModelForm';

import BannerComponent from '@/components/badge/BannerComponent';
import AMANForm from '@/components/ts-form/AMANForm';

import { biodataUser } from '@/store/biodata';
import {
	formlistFormKodeLembagaAtom,
	formListLembagaAtom,
	formTypeInstrument,
} from '@/store/intrument/form';

import {
	ManagementFormSchemaType,
	managemnetForm1,
} from '@/zodSchemas/loginFormSchema';

/**
 * ## Drawer Add new Instrument
 * purpose:
 * - handle create intial data new automate form
 * - trigered from main page on button create in top-right page
 *
 * @param {{
 * 	isOpen: boolean;
 * 	typeInstrument?: { form_type: string }[];
 * 	onClose: () => void;
 * 	refresh: () => void;
 * }} {
 * 	isOpen,
 * 	typeInstrument,
 * 	onClose,
 * 	refresh,
 * }
 * @return {*}
 */

const DrawerCreateForm = ({
	ref,
	isOpen,
	typeInstrument,
	listLembaga,
	listFormKodeLembaga,
	onClose,
	refresh,
}: {
	ref: React.MutableRefObject<null>;
	isOpen: boolean;
	typeInstrument?: { form_type: string }[];
	listLembaga?: { lembaga: string }[];
	listFormKodeLembaga?: { form_kode_lembaga: string }[];
	onClose: () => void;
	refresh: () => void;
}) => {
	const dataBiodata = useAtomValue(biodataUser);

	const [typeFormInstrument, setTypeFormInstrument] =
		useAtom(formTypeInstrument);
	const [listFormLembaga, setTypelistLembaga] = useAtom(formListLembagaAtom);
	const [typelistFormKodeLembaga, setTypelistFormKodeLembaga] = useAtom(
		formlistFormKodeLembagaAtom
	);

	useEffect(() => {
		if (typeInstrument) {
			setTypeFormInstrument(typeInstrument);
		}
		if (listLembaga) {
			setTypelistLembaga(listLembaga);
		}
		if (listFormKodeLembaga) {
			setTypelistFormKodeLembaga(listFormKodeLembaga);
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [typeInstrument, listLembaga, listFormKodeLembaga]);

	const { mutate: createNewModelForm, isLoading: isLoadingCreateInstrument } =
		useNewModelForm();

	const handleSubmitForm = useCallback(
		async (value: ManagementFormSchemaType) => {
			try {
				await createNewModelForm(value, {
					onSuccess: () => {
						onClose();
						refresh();
					},
				});
			} catch (error) {
				console.error('Error when create form instrument', error);
			}
		},
		[createNewModelForm, onClose, refresh]
	);

	const stringGen = () => {
		let text = '';

		const charset = 'abcdefghijklmnopqrstuvwxyz0123456789';

		for (let index = 0; index < 10; index++) {
			text += charset.charAt(Math.floor(Math.random() * charset.length));
		}

		return text.toUpperCase();
	};

	return (
		<Box ref={ref}>
			<Drawer isOpen={isOpen} placement="right" size="md" onClose={onClose}>
				<DrawerOverlay />
				<DrawerContent>
					<DrawerCloseButton />
					<DrawerHeader borderBottomWidth="1px">
						Buat Instrumen Baru
					</DrawerHeader>

					{isLoadingCreateInstrument ? (
						<Box textAlign="center" mt={10}>
							<Flex
								textAlign="center"
								alignContent="center"
								alignItems="center"
								justifyContent="center"
							>
								<Spinner m={4} h={10} w={10} />
							</Flex>
							<Text>Mohon tunggu data sedang dikirim..</Text>
						</Box>
					) : (
						<>
							<Box px={2}>
								<BannerComponent
									marginY={2}
									statusBanner="info"
									title="Perhatian..!"
									description={
										<UnorderedList>
											<ListItem>
												Pastikan sudah memiliki ID Form untuk{' '}
												<Text as="strong">
													Publikasi (di gunakan untuk user public)
												</Text>{' '}
												dan{' '}
												<Text as="strong">
													Testing (di gunakan untuk testing)
												</Text>
											</ListItem>
										</UnorderedList>
									}
								/>
							</Box>

							<DrawerBody>
								<AMANForm
									schema={managemnetForm1}
									onSubmit={handleSubmitForm}
									defaultValues={{
										created_by: dataBiodata?.id,
										admin_name: dataBiodata?.fullName,
										status: 'draft',
										step_status: 1,
										created_at: new Date().toLocaleDateString(),
										randomId: stringGen(),
									}}
									props={{
										created_by: {
											label: 'Id',
											isDisabled: true,
											isHidden: true,
										},
										randomId: {
											label: 'Token',
											isDisabled: true,
											isHidden: true,
										},
										admin_name: {
											label: 'Dibuat Oleh',
											isDisabled: true,
											inputProps: { placeholder: 'Masukan Nama Anda' },
										},
										lembaga: {
											label: 'Lembaga',
											inputProps: { placeholder: 'Pilih Lembaga' },
											isAddable: true,
											options: listFormLembaga?.map((item) => {
												return { value: item.lembaga, label: item.lembaga };
											}) ?? [{ label: '', value: '' }],
										},
										form_kode_lembaga: {
											label: 'Form Kode Lembaga/Divisi',
											inputProps: { placeholder: 'Pilih Kode Lembaga' },
											isAddable: true,
											options: typelistFormKodeLembaga?.map((item) => {
												return {
													value: item.form_kode_lembaga,
													label: item.form_kode_lembaga,
												};
											}) ?? [{ label: '', value: '' }],
										},
										form_type: {
											label: 'Kategori Komponen',
											inputProps: { placeholder: 'Kategori instrument' },
											isAddable: true,
											options: typeFormInstrument?.map((item) => {
												return { value: item.form_type, label: item.form_type };
											}) ?? [{ label: '', value: '' }],
										},
										created_at: {
											label: 'Dibuat Pada',
											isDate: true,
											isFullWidth: true,
											inputProps: { placeholder: 'Masukan Nama Anda' },
										},
										name_form: {
											label: 'Nama Instrument',
											inputProps: { placeholder: 'Masukan Nama Instrument' },
										},
										id_form: {
											label: 'ID Form Publication',
											inputProps: {
												placeholder: 'Masukan ID Form Publication',
											},
										},
										id_form_test: {
											label: 'ID Form Review & Testing',
											inputProps: {
												placeholder: 'Masukan ID Form Review & Testing',
											},
										},
										status: {
											label: 'Status Instrument',
											isDisabled: true,
											defaultValue: 'draft',
										},
										step_status: {
											label: '',
											isDisabled: true,
											isHidden: true,
										},
										path_header_instrument: {
											label: 'Upload Header Instrument',
											isHeaderInstrument: true,
										},
									}}
								/>
							</DrawerBody>

							<DrawerFooter borderTopWidth="1px"></DrawerFooter>
						</>
					)}
				</DrawerContent>
			</Drawer>
		</Box>
	);
};

export default DrawerCreateForm;
