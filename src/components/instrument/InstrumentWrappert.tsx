import { Box, Flex, Text } from '@chakra-ui/react';
import { useRouter } from 'next/router';
import { ReactElement } from 'react';

import FilterInstrument from '@/components/instrument/FilterInstrument';
import NoComponent from '@/components/instrument/NoComponent';

import { ItemInstrument } from '@/types/instrument';

type Props = {
	children: ReactElement;
	data?: ItemInstrument[];
	isHaveForm: boolean;
	setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
};

const InstrumentWrapper = ({
	children,
	data,
	isHaveForm,
	setSearchTerm,
}: Props) => {
	const router = useRouter();

	const { title, mode } = router.query;

	// eslint-disable-next-line unicorn/consistent-function-scoping
	const upperCaseFirstLetter = (text: string) => {
		let newText = '';
		newText = text === 'create' ? 'tambah' : text;
		return text ? newText[0].toUpperCase() + newText.slice(1) : '';
	};

	return (
		<Box m={6}>
			<Flex
				alignItems={{ md: 'center', sm: 'flex-start' }}
				justifyContent="flex-start"
				mb="4"
				flexDirection={{ md: 'row', sm: 'column' }}
			>
				<Text fontSize={['xl', '3xl']} fontWeight={600} lineHeight="36px">
					Instrumen PMU MEQR - {upperCaseFirstLetter(title?.toString() ?? '')}
				</Text>
			</Flex>
			{mode === 'create' ? null : (
				<Box bg="white" p="4" borderRadius="md" mb="8" shadow="sm">
					<FilterInstrument
						setSearchTerm={setSearchTerm}
						isDetail={false}
						data={data}
					/>
				</Box>
			)}
			{isHaveForm === false && <NoComponent router={router} />}
			{children}
		</Box>
	);
};

export default InstrumentWrapper;
