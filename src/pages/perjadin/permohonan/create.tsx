import { useRouter } from 'next/router';
import React, { useState } from 'react';

import AuthAppLayout from '@/components/layouts/auth/AuthAppLayout';
import NewPermohonanStep1 from '@/components/permohonan/NewPermohonanStep1';
import NewPermohonanStep2 from '@/components/permohonan/NewPermohonanStep2';
import NewPermohonanStep3 from '@/components/permohonan/NewPermohonanStep3';
import SubmitSuccess from '@/components/permohonan/SubmitSuccess';

import { NextPageWithLayout } from '@/types/declarations/page';

const CreatePerjadin: NextPageWithLayout = () => {
	const router = useRouter();

	const [stepNewPermohonan, setStepNewPermohonan] = useState<number>(1);

	const handleBack = (step: number) => {
		if (step === 1) {
			router.push('/perjadin/permohonan');
		}
		setStepNewPermohonan(stepNewPermohonan - 1);
	};

	const addStep = () => {
		setStepNewPermohonan(stepNewPermohonan + 1);
	};

	return (
		<>
			{stepNewPermohonan === 1 && (
				<NewPermohonanStep1 handleBack={handleBack} addStep={addStep} />
			)}
			{stepNewPermohonan === 2 && (
				<NewPermohonanStep2 handleBack={handleBack} addStep={addStep} />
			)}
			{stepNewPermohonan === 3 && (
				<NewPermohonanStep3 handleBack={handleBack} addStep={addStep} />
			)}
			{stepNewPermohonan === 4 && <SubmitSuccess />}
		</>
	);
};

CreatePerjadin.getLayout = (page) => {
	return (
		<AuthAppLayout
			pageTitle="Dashboard"
			showBanner={true}
			bgColor="GreenPrimary.50"
		>
			{page}
		</AuthAppLayout>
	);
};

export default CreatePerjadin;
