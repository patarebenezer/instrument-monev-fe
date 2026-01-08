import { Box, Button, Flex, Icon, Text } from '@chakra-ui/react';
import { useRouter } from 'next/router';
import { IoIosAddCircleOutline } from 'react-icons/io';

import AuthAppLayout from '@/components/layouts/auth/AuthAppLayout';
import FilterPermohonan from '@/components/permohonan/FilterPermohonan';
import TablePermohonan from '@/components/permohonan/TablePermohonan';

import { NextPageWithLayout } from '@/types/declarations/page';
const Permohonan: NextPageWithLayout = () => {
	const router = useRouter();

	const handleNewPermohonan = () => {
		router.push('/perjadin/permohonan/create');
	};

	return (
		<Box m={6}>
			<Flex
				alignItems={{ md: 'center', sm: 'flex-start' }}
				justifyContent="space-between"
				mb="4"
				flexDirection={{ md: 'row', sm: 'column' }}
			>
				<Text fontSize={{ md: '5xl', sm: '4xl' }} fontWeight={500}>
					Permohonan Perjadin
				</Text>
				<Button
					leftIcon={<Icon as={IoIosAddCircleOutline} />}
					colorScheme="green"
					onClick={handleNewPermohonan}
				>
					Permohonan Perjadin
				</Button>
			</Flex>
			<Box bg="white" p="4" borderRadius="md" mb="8">
				<FilterPermohonan />
			</Box>
			<Box bg="white" p="4" borderRadius="md">
				<TablePermohonan />
			</Box>
		</Box>
	);
};

Permohonan.getLayout = (page) => {
	return (
		<AuthAppLayout pageTitle="Dashboard" bgColor="GreenPrimary.50">
			{page}
		</AuthAppLayout>
	);
};

export default Permohonan;
