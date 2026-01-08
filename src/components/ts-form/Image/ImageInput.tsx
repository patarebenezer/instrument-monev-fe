import {
	Box,
	Button,
	Flex,
	FormErrorMessage,
	HStack,
	Icon,
	IconButton,
	Text,
	Tooltip,
	VStack,
} from '@chakra-ui/react';
import { useTsController } from '@ts-react/form';
import Compressor from 'compressorjs';
import * as React from 'react';
import { useDropzone } from 'react-dropzone';
import { BiInfoCircle } from 'react-icons/bi';
import { MdCloudUpload } from 'react-icons/md';

import { fetchPdfAsFile } from '@/components/ts-form/Image/FileInput';
import ImageCropperModalButton from '@/components/ts-form/Image/ImageCropperModalButton';
import ImagePreview from '@/components/ts-form/Image/ImagePreview';

import { apiImonev } from '@/store/api';

export interface ImageInputProps {
	label?: string;
	initialPreviewImageURL?: string;
	initial_name_file?: string;
	onReset?: () => void;
	value?: File | Blob | null;
	onBlur?: () => void;
	name?: string;
	errorMessage?: string;
	maxFiles?: number;
	placeholderText?: string;
	altText?: string;
	previewHeight?: string;
	isDraftInstrument?: boolean;
	isHeaderInstrument?: boolean;
}

const accept = {
	'image/*': ['.jpg', '.jpeg', '.png'],
};

const maxSize = 2_000_000; // 2MB

type Reference = HTMLInputElement;

/**
 * Image Input with jpg, jpeg, png only
 *
 * @type {*}
 *
 */
const ImageInput = React.forwardRef<Reference, ImageInputProps>(
	// eslint-disable-next-line sonarjs/cognitive-complexity
	(props, _reference) => {
		const {
			initialPreviewImageURL,
			initial_name_file,
			maxFiles = 1,
			onReset,
			placeholderText,
			altText,
			label,
			isHeaderInstrument,
		} = props;

		const {
			field: { onChange, value },
			error,
		} = useTsController<string | object | File | Blob>();

		const [previewImage, setPreviewImage] = React.useState<string>(
			() => initialPreviewImageURL ?? ''
		);

		const [imageData, setImageData] = React.useState(
			initialPreviewImageURL ?? value
		);

		const imageReference = React.useRef(null);

		const handleChangeImage = (newImage: File) => {
			new Compressor(newImage, {
				quality: 0.8,
				convertSize: maxSize,
				maxHeight: 800,
				convertTypes: ['image/jpeg', 'image/png', 'image/jpg'],
				success: (resultBlob) => {
					const compressedImage = new File([resultBlob], newImage.name, {
						type: newImage.type,
						lastModified: Date.now(),
					});

					setPreviewImage(URL.createObjectURL(compressedImage));
					onChange(compressedImage);
				},
			});
		};

		const { getInputProps, getRootProps, fileRejections } = useDropzone({
			accept,
			maxFiles,
			onDrop: (acceptedFiles) => {
				if (acceptedFiles.length > 0) {
					const file = acceptedFiles[0] as File;
					setImageData(file);
					handleChangeImage(file);
					onChange(imageData);
				}
			},
		});

		// eslint-disable-next-line unicorn/consistent-function-scoping
		const handleDownloadSampleImage = async () => {
			const response = await apiImonev.get(`/hederContohInstrument.png`, {
				responseType: 'blob',
			});
			const blob = await response.data;
			return window.open(URL.createObjectURL(blob), '_blank');
		};

		React.useEffect(() => {
			if (initialPreviewImageURL) {
				const downloadFile = async () => {
					const gcsUrl = initialPreviewImageURL;
					const fileName = initial_name_file?.split('/')[2].toString() ?? '';
					const type = 'image/*';

					const dataFile = await fetchPdfAsFile(gcsUrl, fileName, type);

					if (dataFile) {
						setImageData(dataFile);
						onChange(dataFile);
					} else {
						alert('Failed to fetch Image file.');
					}
				};

				downloadFile();
			}

			// Cleanup function to revoke the Blob URL when the component unmounts
			return () => {
				if (imageData) {
					URL.revokeObjectURL(initialPreviewImageURL ?? '');
				}
			};
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, []);

		const fileRejectionItems = fileRejections.map(({ file, errors }) => (
			<div key={file.name}>
				<div>
					{errors.map((error) => (
						<div key={error.code}>
							{error.message.includes('larger')
								? 'Ukuran berkas terlalu besar'
								: 'Jenis berkas tidak sesuai'}
						</div>
					))}
				</div>
			</div>
		));

		return (
			<VStack w="full" textAlign="left">
				<Flex justifyContent="center">
					<Text textAlign="left">{label}</Text>
					<Tooltip label={`Lihat contoh file ${label}`} placement="bottom-end">
						<IconButton
							aria-label="infoImage"
							icon={<Icon as={BiInfoCircle} />}
							color="green.500"
							boxSize="4"
							onClick={handleDownloadSampleImage}
							rounded="full"
							bg="transparent"
							_hover={{
								bg: 'transparent',
							}}
						/>
					</Tooltip>
				</Flex>
				<Flex
					w="full"
					flexDirection="column"
					alignItems="center"
					p="2"
					border="1px"
					borderRadius="6px"
					borderColor="green.500"
					cursor="pointer"
					bg="green.50"
					color="green.600"
					fontSize={['xs', 'sm']}
					fontWeight={['light', 'normal']}
					textAlign="center"
					_hover={{
						borderColor: 'green.500',
						borderStyle: 'dashed',
					}}
					{...getRootProps()}
				>
					<input ref={imageReference} type="file" {...getInputProps()} />
					<Flex flexDirection="column" alignItems="center" mb="2">
						<Box bg="gray.200"></Box>
						<Icon
							as={MdCloudUpload}
							w="20px"
							h="auto"
							py={2}
							color="green.500"
						/>
						<Text>{placeholderText}</Text>
						<Text maxW="50%">
							{isHeaderInstrument
								? `Unggah kop/header instrument. Ukuran gambar maksimal 2MB
							dengan tipe jpg/png/jpeg,`
								: `
							Unggah foto/scan buku tabungan (halaman depan yang terdapat nomor
							rekening dan nama pemilik tabungan). Ukuran gambar maksimal 2MB
							dengan tipe jpg/png/jpeg.
							`}
						</Text>
					</Flex>

					{previewImage && (
						<>
							<HStack>
								<Button
									onClick={(event) => {
										event.stopPropagation();
										setPreviewImage('');
										onReset?.();
									}}
								>
									Reset
								</Button>
								<ImageCropperModalButton
									imageURL={previewImage}
									onChange={handleChangeImage}
								/>
							</HStack>
							<ImagePreview
								previewImage={previewImage ?? value?.toString()}
								altText={altText ?? ''}
							/>
						</>
					)}
				</Flex>

				<Box w="full">
					<FormErrorMessage>{fileRejectionItems}</FormErrorMessage>
					<FormErrorMessage>{error?.errorMessage?.length}</FormErrorMessage>
				</Box>
			</VStack>
		);
	}
);

export default ImageInput;
