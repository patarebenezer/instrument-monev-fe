import { Button, Flex, Icon, Text } from '@chakra-ui/react';
import Image from 'next/image';
import React from 'react';
import { IoIosAddCircleOutline } from 'react-icons/io';

import Komponent0 from '~/images/komponent-0.png';

const EmptyData = () => {
	return (
		<Flex
			justifyContent="center"
			alignItems="center"
			flexDirection="column"
			gap={4}
		>
			<Image src={Komponent0} alt="icon" />
			<Text fontWeight="500">Tidak ada instrumen</Text>
			<Button
				colorScheme="green"
				leftIcon={<Icon as={IoIosAddCircleOutline} />}
				w="150px"
			>
				Tambah
			</Button>
		</Flex>
	);
};

export default EmptyData;
