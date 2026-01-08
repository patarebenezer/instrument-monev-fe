import {
	Alert,
	AlertDescription,
	AlertIcon,
	AlertTitle,
	Box,
	Button,
	Progress,
	Text,
} from '@chakra-ui/react';
import { useRouter } from 'next/router';
import React, { useEffect, useRef, useState } from 'react';

import { saveSubmissionMonitoring10 } from '@/hooks/submission/usePostSubmissionMonitoring10';
import { useAppToast } from '@/hooks/utils/useAppToast';

import AuthAppLayout from '@/components/layouts/auth/AuthAppLayout';

import {
	IM01Type,
	IM02Type,
	IM03Type,
	IM04Type,
	IM05Type,
	IM06Type,
	IM07Type,
	IM08Type,
	IM09Type,
	IM10Type,
	instrumentPendampinganType,
} from '@/zodSchemas/instrumentSchema';

import { NextPageWithLayout } from '@/types/declarations/page';

const SubmitPage: NextPageWithLayout = () => {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState<boolean>(true);
	const [isError, setIsError] = useState<boolean>(false);

	const { successToast, errorToast } = useAppToast();
	const dataFetchedReference = useRef(false);

	const dataParameters = router.query as
		| instrumentPendampinganType
		| IM01Type
		| IM02Type
		| IM03Type
		| IM04Type
		| IM05Type
		| IM06Type
		| IM07Type
		| IM08Type
		| IM09Type
		| IM10Type;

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
		await saveSubmissionMonitoring10(dataToSend, false)
			.then(() => {
				setTimeout(() => {
					router.push('/dashboard');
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

	return (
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
					height="200px"
				>
					<AlertIcon boxSize="40px" mr={0} />
					<AlertTitle mt={4} mb={1} fontSize="lg">
						{alertTitle}
					</AlertTitle>
					<AlertDescription maxWidth="sm">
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
							'Terima kasih telah mengirimkan formulir Anda'
						)}
					</AlertDescription>
				</Alert>
			)}
		</Box>
	);
};

SubmitPage.getLayout = (page) => {
	return (
		<AuthAppLayout pageTitle="Dashboard" bgColor="white">
			{page}
		</AuthAppLayout>
	);
};

export default SubmitPage;
