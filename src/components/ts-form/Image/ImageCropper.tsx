import { Button, HStack, Icon, IconButton, VStack } from '@chakra-ui/react';
import * as React from 'react';
import { Cropper, ReactCropperElement } from 'react-cropper';
import {
	MdRotate90DegreesCcw,
	MdRotate90DegreesCw,
	MdRotateLeft,
	MdRotateRight,
	MdZoomIn,
	MdZoomOut,
} from 'react-icons/md';
import { TbFlipHorizontal, TbFlipVertical } from 'react-icons/tb';

// eslint-disable-next-line import/no-unresolved
import 'cropperjs/dist/cropper.css';

enum ImageEditAction {
	rotateMinus90 = 'rotate-minus-90',
	rotatePlus90 = 'rotate-plus-90',
	rotateMinus = 'rotate-minus',
	rotatePlus = 'rotate-plus',
	zoomIn = 'zoom-in',
	zoomOut = 'zoom-out',
	flipHorizontal = 'flip-horizontal',
	flipVertical = 'flip-vertical',
}

const actionMappingArray: Array<{
	action: ImageEditAction;
	icon: React.ReactElement;
	label: string;
}> = [
	{
		action: ImageEditAction.rotateMinus90,
		icon: <Icon as={MdRotate90DegreesCcw} />,
		label: 'Rotate Left 90 Degrees',
	},
	{
		action: ImageEditAction.rotatePlus90,
		icon: <Icon as={MdRotate90DegreesCw} />,
		label: 'Rotate Right 90 Degrees',
	},
	{
		action: ImageEditAction.rotateMinus,
		icon: <Icon as={MdRotateLeft} />,
		label: 'Rotate Left',
	},
	{
		action: ImageEditAction.rotatePlus,
		icon: <Icon as={MdRotateRight} />,
		label: 'Rotate Right',
	},
	{
		action: ImageEditAction.zoomIn,
		icon: <Icon as={MdZoomIn} />,
		label: 'Zoom In',
	},
	{
		action: ImageEditAction.zoomOut,
		icon: <Icon as={MdZoomOut} />,
		label: 'Zoom Out',
	},
	{
		action: ImageEditAction.flipHorizontal,
		icon: <Icon as={TbFlipHorizontal} />,
		label: 'Flip Horizontal',
	},
	{
		action: ImageEditAction.flipVertical,
		icon: <Icon as={TbFlipVertical} />,
		label: 'Flip Vertical',
	},
];

export interface ImageCropperProps {
	imageURL: string;
	onSaveCroppedFile: (newCroppedImage: File) => void;
	onCancel: () => void;
}

const ImageCropper: React.FC<ImageCropperProps> = ({
	imageURL,
	onSaveCroppedFile,
	onCancel,
}) => {
	const cropperReference = React.useRef<ReactCropperElement>(null);

	const [croppedImage, setCroppedImage] = React.useState(imageURL);

	const onCrop = () => {
		const cropper = cropperReference.current?.cropper;
		setCroppedImage(cropper?.getCroppedCanvas().toDataURL() ?? imageURL);
	};

	const handleSaveCrop = () => {
		fetch(croppedImage)
			.then((result) => result.blob())
			.then((blob) => {
				const croppedImageFile = new File([blob], 'File name', {
					type: 'image/png',
				});
				onSaveCroppedFile(croppedImageFile);
			});
	};

	const handleEditImage = (action: ImageEditAction) => {
		const cropper = cropperReference.current?.cropper;

		switch (action) {
			case ImageEditAction.rotateMinus90: {
				cropper?.rotate(-90);
				break;
			}

			case ImageEditAction.rotatePlus90: {
				cropper?.rotate(90);
				break;
			}

			case ImageEditAction.rotateMinus: {
				cropper?.rotate(-1);
				break;
			}

			case ImageEditAction.rotatePlus: {
				cropper?.rotate(1);
				break;
			}

			case ImageEditAction.zoomIn: {
				cropper?.zoom(0.1);
				break;
			}

			case ImageEditAction.zoomOut: {
				cropper?.zoom(-0.1);
				break;
			}

			case ImageEditAction.flipHorizontal: {
				cropper?.scaleX(-cropper?.getData().scaleX);
				break;
			}

			case ImageEditAction.flipVertical: {
				cropper?.scaleY(-cropper?.getData().scaleY);
				break;
			}

			default: {
				break;
			}
		}
	};

	return (
		<VStack>
			<Cropper
				src={imageURL}
				style={{ height: 400, width: '100%' }}
				initialAspectRatio={16 / 9}
				guides
				crop={onCrop}
				ref={cropperReference}
			/>

			<VStack>
				<HStack>
					{actionMappingArray.map((actionItem) => (
						<IconButton
							key={actionItem.action}
							aria-label={actionItem.label}
							onClick={() => handleEditImage(actionItem.action)}
							icon={actionItem.icon}
						/>
					))}
				</HStack>
				<HStack>
					<Button onClick={() => onCancel()}>Batal</Button>
					<Button onClick={() => handleSaveCrop()} colorScheme="green">
						Simpan
					</Button>
				</HStack>
			</VStack>
		</VStack>
	);
};

export default ImageCropper;
