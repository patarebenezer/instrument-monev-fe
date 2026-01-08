import { Box, Button, Icon, Text } from '@chakra-ui/react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';
import { IoMdSave } from 'react-icons/io';

import SuccessIcon from '../../../public/images/success-icon.png';

const SubmitSuccess = () => {
	const router = useRouter();
	return (
		<Box
			w="100%"
			h="100%"
			background="linear-gradient(to bottom, #ECEED9, #FBFEFC)"
		>
			<Box
				paddingY="3rem"
				display="flex"
				flexDirection="column"
				alignItems="center"
			>
				<Text fontSize="4xl" fontWeight="600" color="green">
					Berhasil!
				</Text>

				<Image
					src={SuccessIcon}
					alt="sukses"
					style={{
						objectFit: 'contain',
						width: '800px',
						backgroundPosition: 'center',
					}}
				/>

				<Text fontWeight="600" fontSize="3xl" marginTop="3rem">
					Selamat Anda sudah berhasil mengajukan permohonan baru!
				</Text>
				<Button
					mt="6"
					colorScheme="green"
					w="55%"
					marginTop="4rem"
					leftIcon={<Icon as={IoMdSave} />}
					onClick={() => router.push('/perjadin/permohonan')}
				>
					OK
				</Button>
				<Text mt="6" color="gray.600" textAlign="center" fontSize="sm" w="55%">
					*** Hasil pengajuan menunggu proses verifikasi dari PPK. max (3 x 24)
					jam. atau mungkin membutuhkan waktu yang lebih singkat atau lebih lama
					karena menunggu antrian
				</Text>
			</Box>
		</Box>
	);
};

export default SubmitSuccess;
