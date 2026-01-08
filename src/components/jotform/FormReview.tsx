import {
	Box,
	Button,
	Divider,
	Icon,
	InputGroup,
	SimpleGrid,
	Text,
	Textarea,
} from '@chakra-ui/react';
import React from 'react';
import { MdCopyAll } from 'react-icons/md';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { NewInstrumentInfo, ReferenceQuestionType } from '@/types/instrument';

const FormReview = ({ data }: { data: NewInstrumentInfo }) => {
	const { infoToast, errorToast } = useAppToast();

	const handleCopyLink = async (
		form_type: string,
		kode_form: string | undefined,
		detail_reference: ReferenceQuestionType[] | undefined
	) => {
		try {
			const link =
				process.env.NEXT_PUBLIC_BASE_URL +
				'/submission/test?id_jotform={id}&nama_kuisioner={nama_kuisioner}&form_type=' +
				form_type +
				'&kode_kuisioner=' +
				kode_form +
				`&${
					!!detail_reference &&
					detail_reference
						?.map((value) => `${value.unique_params}={${value.unique_params}}`)
						.join('&')
						.toString()
				}`;
			await navigator.clipboard.writeText(link);
			infoToast({
				description: 'Link berhasil di copy',
			});
		} catch (error) {
			errorToast({
				description: 'Terdapat kesalahan copy link:' + error,
			});
		}
	};

	const urlJotform = (process.env.NEXT_PUBLIC_BASE_URL +
		`/submission/test?id_jotform={id}&nama_kuisioner={data.nama_kuisioner}&form_type=` +
		data.form_type +
		'&kode_kuisioner=' +
		data.kode_form +
		`&${
			!!data.detail_reference &&
			data.detail_reference
				?.map((value) => `${value.unique_params}={${value.unique_params}}`)
				.join('&')
				.toString()
		}`) as string;

	return (
		<Box w="full">
			<Text my={1} color="GreenPrimary.400" fontSize="xl" fontWeight="bold">
				Info Form
			</Text>
			<SimpleGrid
				marginLeft={[0, 0, 2, 2]}
				columns={[1, 1, 2, 2]}
				columnGap={1}
				textAlign={['center', 'center', 'start', 'start']}
			>
				<Text my={1} fontWeight="bold">
					ID
				</Text>
				<Text my={1} fontWeight="medium">
					{data.id}
				</Text>
				<Text my={1} fontWeight="bold">
					Nama Form
				</Text>
				<Text my={1} fontWeight="medium">
					{data.name_form}
				</Text>
				<Text my={1} fontWeight="bold">
					Dibuat Oleh
				</Text>
				<Text my={1} fontWeight="medium">
					{data.admin_name}
				</Text>
				<Text my={1} fontWeight="bold">
					Dibuat Pada
				</Text>
				<Text my={1} fontWeight="medium">
					{new Date(data.created_at).toLocaleDateString()}
				</Text>
				<Text my={1} fontWeight="bold">
					Id Test Jotform
				</Text>
				<Text my={1} fontWeight="medium">
					{data.id_form_test}
				</Text>
			</SimpleGrid>

			<Divider w="full" my={4} />

			<Text color="GreenPrimary.400" my={1} fontSize="xl" fontWeight="bold">
				Step Testing
			</Text>

			<SimpleGrid
				marginLeft={[0, 0, 2, 2]}
				columns={1}
				columnGap={1}
				textAlign={['center', 'center', 'start', 'start']}
			>
				<Text mt={1} fontWeight="bold">
					1. Salin Link ke Jotform
				</Text>
				<Text my={1} fontSize="md" fontWeight="normal" flex={1}>
					Klik pada icon tombol warna hitam di bawah, jika muncul info sukses
					maka link berhasil tersalin.
				</Text>
				<SimpleGrid columns={1} columnGap={1}>
					<InputGroup w="full" rounded="md" size="sm" fontWeight="bold">
						<Textarea
							bg="gray.300"
							w="full"
							maxH="fit-content"
							isDisabled
							value={urlJotform.trim()}
							color="gray.700"
							_hover={{ borderColor: 'green.700' }}
						/>
						<Box position="absolute" right={0}>
							<Button
								position="relative"
								aria-label="copy-link-url-jotform"
								size="sm"
								bg="black"
								color="white"
								_hover={{ color: 'white' }}
								onClick={() => {
									handleCopyLink(
										data.form_type,
										data.kode_form,
										data.detail_reference
									);
								}}
								leftIcon={<Icon as={MdCopyAll} color="white" />}
							>
								Copy
							</Button>
						</Box>
					</InputGroup>
				</SimpleGrid>
				<Text mt={3} fontWeight="bold">
					2. Masuk Ke Jotform
				</Text>
				<Text mt={3} fontWeight="bold">
					3. Pilih Instrument
				</Text>
				<Text my={1} fontSize="md" fontWeight="normal" flex={1}>
					Pilih form <Text as="strong">{data.name_form}</Text> yang biasanya
					terletak pada folder tertentu atau Anda dapat melihat secara
					keseluruhan pada folder <Text as="strong">All My Form</Text>
				</Text>
				<Text mt={3} fontWeight="bold">
					4. Configurasi Link Redirect
				</Text>
				<Text my={1} fontSize="md" fontWeight="normal" flex={1}>
					klik pada pilihan <Text as="strong">Edit Form</Text> lalu masuk pada
					tab <Text as="strong">Settings</Text>, pilih{' '}
					<Text as="strong">Thank You Page</Text>. Pastikan pada pilihan{' '}
					<Text as="strong">Redirect to an external link after submission</Text>{' '}
					dan <Text as="strong">Redirect with HTTP POST</Text> tercentang,
					kemudian tempel (paste) link di atas pada bagian{' '}
					<Text as="strong">Enter URL</Text>
				</Text>
				<Text mt={3} fontWeight="bold">
					5. Form Anda Siap di Test
				</Text>
			</SimpleGrid>
		</Box>
	);
};

export default FormReview;
