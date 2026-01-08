import { Box, Button, Flex, Icon, IconButton, Text } from '@chakra-ui/react';
import Cookies from 'js-cookie';
import { NextPageContext } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { MdArrowLeft, MdCancel, MdPlayCircle } from 'react-icons/md';

import { useStepView } from '@/hooks/utils/useStepView';

import FormInjection from '@/components/jotform/FormInjection';
import FormReview from '@/components/jotform/FormReview';
import JotFormAutomateEmbed from '@/components/jotform/jotformAutomate';
import AuthAppLayout from '@/components/layouts/auth/AuthAppLayout';

import { apiImonev } from '@/store/api';

import { NewInstrumentInfo } from '@/types/instrument';

const PageJotformView = ({ data }: { data: NewInstrumentInfo }) => {
	const router = useRouter();
	const [stepReview, setStepReview] = useState<number>(1);
	const [idForm, setIdForm] = useState<string>('');
	const [selectedData, setSelectedData] = useState([]);

	function onChangeField(value: number) {
		setStepReview(value + 1);
	}

	useEffect(() => {
		if (router.query?.id_form !== undefined) {
			setIdForm(router.query?.id_form.toString());
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [idForm]);

	const { step, isFirstStep, isLastStep, backStep, nextStep } = useStepView([
		<FormReview key={stepReview} data={data} />,
		<FormInjection
			key={stepReview}
			setSelectedData={setSelectedData}
			data={data}
		/>,
		<JotFormAutomateEmbed
			data={data}
			selectedData={selectedData}
			key={stepReview}
			id={idForm}
			onChangeField={onChangeField}
		/>,
	]);

	useEffect(() => {
		if (selectedData.length > 0) {
			nextStep();
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selectedData]);

	return (
		<AuthAppLayout pageTitle="Form Automate" bgColor="GreenPrimary.50">
			<Box w="100%" p={6}>
				<Flex
					alignItems="center"
					justifyContent="space-between"
					mb="8"
					w="full"
					flexDirection={['column', 'column', 'row', 'row']}
				>
					<Flex w="full" alignItems="flex-start">
						<IconButton
							variant="ghost"
							colorScheme="black"
							aria-label="Call Sage"
							onClick={() => router.back()}
							fontSize="20px"
							icon={<Icon as={MdArrowLeft} boxSize="12" />}
						/>
						<Text
							fontSize={['xl', 'xl', '2xl', '3xl']}
							fontWeight={600}
							lineHeight="36px"
						>
							Preview & Test Form
						</Text>
					</Flex>
					<Flex gap={4}>
						{isFirstStep && (
							<Button
								size="sm"
								type="button"
								color="GreenPrimary.400"
								onClick={backStep}
								variant="outline"
								borderColor="GreenPrimary.400"
								leftIcon={<Icon as={MdCancel} />}
							>
								Back
							</Button>
						)}
						{!isLastStep && (
							<Button
								size="sm"
								bg="GreenPrimary.400"
								color="white"
								onClick={nextStep}
								_hover={{
									color: 'white',
								}}
								rightIcon={<Icon as={MdPlayCircle} />}
							>
								{isFirstStep ? 'Start Testing' : 'Next Step'}
							</Button>
						)}
					</Flex>
				</Flex>
				<Box bg="white" p="4" borderRadius="md" mb="8">
					{step}
				</Box>
			</Box>
		</AuthAppLayout>
	);
};

PageJotformView.getInitialProps = async (context: NextPageContext) => {
	const { query } = context;

	let data;

	try {
		if (query.id_data !== undefined) {
			await apiImonev
				.get(`/api/v1/form-management/${query.id_data}`, {
					headers: {
						Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
					},
				})
				.then((response) => {
					data = response.data?.data;
					return response.data?.data;
				});
		}
	} catch {
		data = [];
	}

	return {
		data,
	};
};

export default PageJotformView;
