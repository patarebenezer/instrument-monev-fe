import {
	Button,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalHeader,
	ModalOverlay,
	Text,
	useDisclosure,
} from '@chakra-ui/react';
import dynamic from 'next/dynamic';
import * as React from 'react';

const ImageCropper = dynamic(
	() => import('@/components/ts-form/Image/ImageCropper'),
	{
		ssr: false,
	}
);

export interface ImageCropperModalButtonProps {
	imageURL: string;
	onChange: (newCroppedImageFile: File) => void;
}

const ImageCropperModalButton: React.FC<ImageCropperModalButtonProps> = ({
	imageURL,
	onChange,
}) => {
	const disclosure = useDisclosure();

	const handleSaveImageFile = (newImage: File) => {
		onChange(newImage);
		disclosure.onClose();
	};

	return (
		<>
			<Button
				bg="white"
				border="1px solid"
				borderColor="gray.300"
				onClick={(event) => {
					event.stopPropagation();
					disclosure.onOpen();
				}}
				my="4"
			>
				<Text>Edit Gambar</Text>
			</Button>
			<Modal
				isOpen={disclosure.isOpen}
				onClose={disclosure.onClose}
				size="full"
			>
				<ModalOverlay />
				<ModalContent rounded="md" pt={2}>
					<ModalHeader borderColor="gray.300">
						<Text fontSize="md">Edit Gambar</Text>
					</ModalHeader>
					<ModalCloseButton mt={3} />
					<ModalBody>
						<ImageCropper
							imageURL={imageURL}
							onSaveCroppedFile={handleSaveImageFile}
							onCancel={disclosure.onClose}
						/>
					</ModalBody>
				</ModalContent>
			</Modal>
		</>
	);
};

export default ImageCropperModalButton;
