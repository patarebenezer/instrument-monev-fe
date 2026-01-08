import {
	Button,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalFooter,
	ModalOverlay,
	Text,
} from '@chakra-ui/react';
import React from 'react';

type ModalLokasiProps = {
	isOpen: boolean;
	onClose: () => void;
	title: string;
	children: React.ReactNode;
};

const ModalLokasi = ({
	isOpen,
	onClose,
	title,
	children,
}: ModalLokasiProps) => {
	return (
		<Modal isOpen={isOpen} onClose={onClose} size="xl">
			<ModalOverlay />
			<ModalContent p={8}>
				<ModalCloseButton />
				<ModalBody mt="1rem">
					<Text fontSize="3xl" fontWeight="400" mb={4}>
						{title}
					</Text>
					{children}
				</ModalBody>
				<ModalFooter>
					<Button w="100%" colorScheme="green" onClick={onClose}>
						Simpan
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	);
};

export default ModalLokasi;
