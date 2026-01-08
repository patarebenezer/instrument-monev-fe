import { Box, Button, Icon, Image, Text } from '@chakra-ui/react';
import { NextRouter } from 'next/router';
import React, { ReactNode } from 'react';
import { IoIosAddCircle } from 'react-icons/io';

import Img from '~/images/no_instrument.png';

type Props = {
	router: NextRouter;
	title?: string;
	description?: ReactNode;
	isLoading?: boolean;
	handleTambahComponent?: () => void;
};

/**
 * @Info_No_Component
 *
 * @param {*} {router}
 * @return {*}
 */
const NoComponent: React.FC<Props> = ({
	router,
	title,
	description,
	isLoading,
	handleTambahComponent,
}) => {
	return (
		<Box
			w="full"
			h="36"
			py={['20', '20', '40', '52']}
			display="flex"
			justifyContent="center"
			alignItems="center"
			flexDir="column"
		>
			<Image h={20} minH={20} maxH={20} src={Img.src} alt="icon-no-component" />
			<Text fontWeight={800}>{title ?? 'Tidak ada data instrumen.!'}</Text>
			{router.pathname === '/instrument/[name]/[id]' ? (
				<Button
					mt={5}
					leftIcon={<Icon as={IoIosAddCircle} />}
					colorScheme="green"
					isDisabled={isLoading}
					size="sm"
					minH={10}
					h={10}
					onClick={handleTambahComponent}
				>
					Tambah Instrumen
				</Button>
			) : (
				<Text
					fontWeight={400}
					maxW="64"
					minW="48"
					display="flex"
					textAlign="center"
					justifyContent="center"
				>
					{description ??
						'Validasi token instrumen Anda terlebih dahulu untuk mengisi instrumen'}
				</Text>
			)}
		</Box>
	);
};

export default NoComponent;
