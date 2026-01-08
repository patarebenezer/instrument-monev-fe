import {
	Badge,
	Box,
	Card,
	Flex,
	Tag,
	TagLabel,
	TagLeftIcon,
	Text,
} from '@chakra-ui/react';
import { useSetAtom } from 'jotai';
import { useRouter } from 'next/router';
import React from 'react';
import { MdDomain } from 'react-icons/md';

import useGetTotalSubmition from '@/hooks/newModel/useGetTotalSubmition';

import { formNameSelectedAtom } from '@/store/instrument';
import { kodeKuisionerSelected } from '@/store/intrument/newModelInstrument';

import { DetailReference } from '@/types/instrument';

type Props = {
	type?: string;
	title?: string;
	instrument: string;
	formId?: string;
	isNeedToken?: boolean;
	dataToken?: string;
	kodeFormLembaga?: string;
	reference?: DetailReference[];
	fromPath?: string | string[];
	name?: string | string[];
	keyParameters?: DetailReference[];
};

const InstrumentCard = ({
	type,
	title,
	instrument,
	formId,
	isNeedToken,
	reference,
	dataToken,
	kodeFormLembaga,
	name,
	fromPath,
	keyParameters,
}: Props) => {
	const router = useRouter();
	const setFormNameSelected = useSetAtom(formNameSelectedAtom);
	const { data: dataTotalSubmitoin } = useGetTotalSubmition();
	const setKodeKuisioner = useSetAtom(kodeKuisionerSelected);

	const handleRedirect = () => {
		setFormNameSelected(title ?? '');
		setKodeKuisioner(instrument);
		router.push(
			{
				pathname: '/instrument/[name]/[id]',
				query: {
					formId: formId,
					instrumentId: instrument,
					mode: 'view',
					token: isNeedToken,
					parameter: !!keyParameters && keyParameters[0].column_reference,
					dataToken: dataToken,
					from: fromPath,
					name: name,
					reference: JSON.stringify(reference),
				},
			},
			`/instrument/${type}/${instrument}?formId=${formId}&name=${name}&instrumentId=${instrument}&mode=view&token=${isNeedToken}
			&parameter=${!!keyParameters && keyParameters[0].column_reference}
			&dataToken=${dataToken}&from=${fromPath}&reference=${JSON.stringify(reference)}`
		);
	};

	return (
		<Card
			p={6}
			_hover={{
				cursor: 'pointer',
				bgGradient: 'linear(to-br, green.200, green.500)',
				color: 'white',
			}}
			maxW={instrument === 'monitoring' ? '48%' : 'full'}
			w="full"
			h={['52', '52', '52', '64']}
			display="flex"
			alignItems="center"
			justifyContent="flex-start"
			onClick={handleRedirect}
		>
			<Box position="relative" w="full" h="full">
				<Box position="absolute" top={0} right={0}>
					{dataTotalSubmitoin?.map((value) =>
						value.kode === instrument ? (
							<Badge
								key={value.kode}
								w="7"
								h="7"
								bg={value.total > 3 ? 'green.500' : 'gray.300'}
								color={value.total > 3 ? 'white' : 'black'}
								rounded="full"
								display="flex"
								justifyContent="center"
								alignItems="center"
							>
								{value.total}
							</Badge>
						) : null
					)}
				</Box>
				<Flex
					w="90%"
					alignItems="start"
					justifyContent="flex-start"
					flexDir="column"
				>
					<Text
						fontSize={['md', 'xl', 'xl', 'xl']}
						w="full"
						fontWeight="medium"
					>
						{title}
					</Text>
				</Flex>
			</Box>
			<Box position="relative" w="full" h="full">
				<Box position="absolute" bottom={0} zIndex={2}>
					<Flex w="full" mt={4} gap={4} flex={1} flexWrap="wrap">
						<Tag color="black" variant="outline">
							<TagLeftIcon boxSize="12px" as={MdDomain} />
							<TagLabel fontSize={['sm', 'sm', 'md', 'md']} fontWeight="light">
								{type}
							</TagLabel>
						</Tag>
						<Tag color="black" variant="outline">
							<TagLeftIcon boxSize="12px" as={MdDomain} />
							<TagLabel fontSize={['sm', 'sm', 'md', 'md']} fontWeight="light">
								{instrument}
							</TagLabel>
						</Tag>
						<Tag color="black" variant="outline">
							<TagLeftIcon boxSize="12px" as={MdDomain} />
							<TagLabel fontSize={['sm', 'sm', 'md', 'md']} fontWeight="light">
								{kodeFormLembaga}
							</TagLabel>
						</Tag>
					</Flex>
				</Box>
			</Box>
			<Box
				position="absolute"
				width="0"
				height="0"
				borderLeft="0px solid transparent"
				borderRight="30px solid transparent"
				roundedBottomRight="md"
				borderTop="30px solid white"
				bg="green.500"
				bottom="0"
				right="0"
			></Box>
		</Card>
	);
};

export default InstrumentCard;
