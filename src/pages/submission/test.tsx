import {
	Alert,
	AlertDescription,
	AlertIcon,
	AlertTitle,
	Box,
	Button,
	Drawer,
	DrawerBody,
	DrawerCloseButton,
	DrawerContent,
	DrawerFooter,
	DrawerHeader,
	DrawerOverlay,
	Flex,
	Progress,
	Text,
	useDisclosure,
} from '@chakra-ui/react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import React, { useEffect, useRef, useState } from 'react';
import { pdfjs } from 'react-pdf';

import { saveSubmissionMonitoring10 } from '@/hooks/submission/usePostSubmissionMonitoring10';
import { useAppToast } from '@/hooks/utils/useAppToast';

import PdfViewer from '@/components/instrument/PdfViewer';
import AuthAppLayout from '@/components/layouts/auth/AuthAppLayout';

import { apiImonev } from '@/store/api';

import { IM10Type } from '@/zodSchemas/instrumentSchema';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/legacy/build/pdf.worker.min.js`;

const SubmitPage = () => {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState<boolean>(true);
	const { onOpen, isOpen, onClose } = useDisclosure();
	const [urlPdf, setUrlPdf] = useState<string>('');
	const [isError, setIsError] = useState<boolean>(false);
	const [_isSuccess, setIsSuccess] = useState<boolean>(false);
	const [totalPage, setTotalPage] = useState<number>(1);

	const { successToast, errorToast } = useAppToast();
	const dataFetchedReference = useRef(false);

	const dataParameters = router.query as IM10Type;

	useEffect(() => {
		if (dataFetchedReference.current) {
			return;
		}
		runPostSubmission();

		dataFetchedReference.current = true;

		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const runPostSubmission = async () => {
		setIsLoading(true);

		const dataToSend = dataParameters as IM10Type;
		await saveSubmissionMonitoring10(dataToSend, true)
			.then(() => {
				setTimeout(() => {
					setIsSuccess(true);
				}, 2000);
				successToast({
					title: `Berhasil menyimpan form`,
				});
			})
			.catch(() => {
				setIsError(true);
				errorToast({
					title: `Gagal menyimpan form`,
				});
			})
			.finally(() => {
				setIsLoading(false);
			});
	};

	const alertStatus = isError ? 'error' : 'success';
	const alertTitle = isError
		? 'Gagal Menyimpan Form'
		: 'Berhasil Menyimpan Form';

	const handleViewPDFTestSubmition = async () => {
		const response = await apiImonev.get(
			`/api/v1/form-management/kode-form?kode=${router.query?.kode_kuisioner}`,
			{
				headers: {
					Authorization: 'Bearer ' + Cookies.get('monev-token'),
				},
			}
		);

		const link = response.data?.data?.testing_pdf_link;

		const pdfUrl = await axios.get(link, {
			responseType: 'blob',
		});

		const blob = await pdfUrl.data;
		const arrayBuffer = await blob.arrayBuffer();
		const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;

		const totalPages = pdf.numPages;
		setTotalPage(totalPages);

		const reader = new FileReader();

		reader.onloadend = () => {
			const base64data = reader.result;
			onOpen();
			setUrlPdf(base64data?.toString() ?? '');
		};

		reader.readAsDataURL(blob);
	};

	const handleRedirect = () => {
		return router.push('/form');
	};

	return (
		<AuthAppLayout pageTitle="Dashboard" bgColor="white">
			<Box m={4}>
				{isLoading ? (
					<>
						<Text mb={2}>Harap tunggu, sedang menyimpan Form</Text>
						<Progress size="xs" isIndeterminate colorScheme="green" />
					</>
				) : (
					<Alert
						status={alertStatus}
						variant="subtle"
						flexDirection="column"
						alignItems="center"
						justifyContent="center"
						textAlign="center"
						height="40rem"
					>
						<AlertIcon boxSize="40px" mr={0} />
						<AlertTitle mt={4} mb={1} fontSize="lg">
							{alertTitle}
						</AlertTitle>
						<AlertDescription maxWidth={['sm', 'sm', 'md', 'xl']}>
							{isError ? (
								<>
									<Button
										colorScheme="teal"
										onClick={() => router.replace('/dashboard')}
										mt={2}
									>
										Isi Form kembali
									</Button>
								</>
							) : (
								<Flex justifyContent="center" flexDir="column" gap={3}>
									<Text fontSize="lg">
										Terima kasih telah mencoba formulir baru Anda
									</Text>

									<Text py={2}>
										Tahap selanjutnya memeriksa hasil submition Anda dengan klik
										tombol <Text as="strong">Lihat Hasil Form Anda</Text>,
										kemudian jika sudah benar, langkah selanjutnya adalah
										mensalin <Text as="strong">Link Jotform</Text> dan tempelkan
										pada formulir jotform yang di peruntukan untuk
										dipublikasikan.
									</Text>
									<Text pt={2} bg="red.200" p={2} rounded="md">
										Jika terdapat kesalahan mohon periksa kembali pada
										point-point berikut :{' '}
										<Text fontWeight="semibold">
											ID form testing, detail file referensi dan Link Jotform
											Testing
										</Text>
									</Text>
									<Button
										my={2}
										size="sm"
										variant="solid"
										colorScheme="green"
										onClick={handleViewPDFTestSubmition}
									>
										Lihat Hasil Form Anda
									</Button>
								</Flex>
							)}
						</AlertDescription>
					</Alert>
				)}
			</Box>
			<Drawer
				isOpen={isOpen}
				placement="right"
				onClose={onClose}
				size={['full', 'full', 'md', 'lg']}
			>
				<DrawerOverlay />
				<DrawerContent>
					<DrawerCloseButton />
					<DrawerHeader>Hasil Testing Form Anda</DrawerHeader>

					<DrawerBody>
						<PdfViewer pdfUrl={urlPdf} totalPage={totalPage} />
					</DrawerBody>

					<DrawerFooter display="flex">
						<Button
							variant="solid"
							colorScheme="green"
							size="sm"
							onClick={handleRedirect}
						>
							Lanjut ke Tahap Selanjutnya
						</Button>
					</DrawerFooter>
				</DrawerContent>
			</Drawer>
		</AuthAppLayout>
	);
};

export default SubmitPage;
