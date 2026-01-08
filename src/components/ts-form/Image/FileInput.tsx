import {
	Box,
	Flex,
	FormErrorMessage,
	Icon,
	IconButton,
	Text,
	Tooltip,
	VStack,
} from '@chakra-ui/react';
import { useTsController } from '@ts-react/form';
import { useAtom } from 'jotai';
import * as React from 'react';
import { useDropzone } from 'react-dropzone';
import { BiInfoCircle } from 'react-icons/bi';
import { MdCloudUpload } from 'react-icons/md';

import { apiImonev } from '@/store/api';
import { fileDataAtom } from '@/store/intrument/form';

export async function fetchPdfAsFile(
	gcsUrl: string,
	fileName: string,
	_type?: string
) {
	try {
		// Fetch the PDF file as a blob
		const response = await fetch(gcsUrl);
		const blob = await response.blob();

		return new File([blob], fileName, { type: blob.type });
	} catch (error) {
		console.error('Error fetching PDF:', error);
		return null;
	}
}

export interface FileInputProps {
	label?: string;
	initialPreviewFileURL?: string;
	initialPreviewImageURL?: string;
	onReset?: () => void;
	value?: File | Blob | null;
	onBlur?: () => void;
	name?: string;
	previewLinkFile?: string;
	errorMessage?: string;
	maxFiles?: number;
	placeholderText?: string;
	altText?: string;
	previewHeight?: string;
	isDraftInstrument?: boolean;
	isHeaderInstrument?: boolean;
	isReferenceFile?: boolean;
}

const accept = {
	'application/pdf': ['.pdf'],
};

type Reference = HTMLInputElement;

/**
 * File Input with pdf only
 *
 * @type {*}
 *
 */
const FileInput = React.forwardRef<Reference, FileInputProps>(
	// eslint-disable-next-line sonarjs/cognitive-complexity
	(props, _reference) => {
		const {
			initialPreviewFileURL,
			previewLinkFile,
			maxFiles = 1,
			placeholderText,
			label,
		} = props;

		const {
			field: { onChange, value },
			error,
		} = useTsController<string | object | File | Blob>();

		const [fileData, setFileData] = useAtom(fileDataAtom);

		const pdfReference = React.useRef(null);

		const { getInputProps, getRootProps, fileRejections } = useDropzone({
			accept: accept,
			maxFiles,
			onDrop: (acceptedFiles) => {
				if (acceptedFiles.length > 0) {
					const file = acceptedFiles[0] as File;
					setFileData(file);
					onChange(value);
				}
			},
		});

		const [fileNamePDF, setFileNamePDF] = React.useState<string>(
			() => initialPreviewFileURL ?? ''
		);

		React.useEffect(() => {
			if (initialPreviewFileURL) {
				const downloadPdf = async () => {
					const gcsUrl =
						process.env.NEXT_PUBLIC_GOOGLE_API_IMONEV + initialPreviewFileURL;
					const fileName = initialPreviewFileURL.split('/')[2].toString();
					const type = 'application/pdf';

					const pdfFile = await fetchPdfAsFile(gcsUrl, fileName, type);

					if (pdfFile) {
						setFileData(pdfFile);
					} else {
						alert('Failed to fetch PDF file.');
					}
				};

				downloadPdf();
			}

			// Cleanup function to revoke the Blob URL when the component unmounts
			return () => {
				if (fileData) {
					URL.revokeObjectURL(initialPreviewFileURL ?? '');
				}
			};
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, []);

		React.useEffect(() => {
			if (!fileData?.toString().includes('https')) {
				const filenames = Object.keys(fileData).map(() => {
					const value = fileData as Record<string, Blob | File>;
					return value.name?.toString();
				});

				onChange(fileData);
				setFileNamePDF(filenames.join(', '));
			}

			if (fileData?.toString().includes('https')) {
				const filenames = Object.keys(fileData).map(() => {
					const value = fileData as Record<string, Blob | File>;
					return value.name?.toString();
				});

				onChange(fileData);
				setFileNamePDF(filenames.join(', '));
			}

			return () => {};
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, [fileData]);

		// eslint-disable-next-line unicorn/consistent-function-scoping
		const handleDownloadSampleImage = async () => {
			const response = await apiImonev.get(`/KUISIONER_IM04.pdf`, {
				responseType: 'blob',
			});
			const blob = await response.data;
			const blobUrl = URL.createObjectURL(blob);
			return window.open(blobUrl, '_blank');
		};

		const fileRejectionItems = fileRejections.map(({ file, errors }) => (
			<Box key={file.name}>
				<Flex alignItems="center">
					{errors.map((error) => (
						<Text fontWeight="bold" color="red.500" key={error.code}>
							{error.message.includes('larger')
								? 'Ukuran berkas terlalu besar'
								: 'Jenis berkas tidak sesuai'}
						</Text>
					))}
				</Flex>
			</Box>
		));

		return (
			<VStack w="full" textAlign="left">
				<Flex>
					<Text textAlign="left">{label}</Text>
					<Tooltip label={`Lihat contoh file ${label}`} placement="bottom-end">
						<IconButton
							aria-label="infoImage"
							icon={<Icon as={BiInfoCircle} />}
							color="green.500"
							onClick={handleDownloadSampleImage}
							boxSize="4"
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
					<input ref={pdfReference} type="file" {...getInputProps()} />
					<Flex flexDirection="column" alignItems="center" mb="2">
						<Icon
							as={MdCloudUpload}
							w="20px"
							h="auto"
							py={2}
							color="green.500"
						/>
						<Text>{placeholderText}</Text>
						<Text maxW="50%">
							Unggah file draft instrument Anda saat ini. Ukuran file maksimal
							5MB dengan tipe pdf
						</Text>
					</Flex>
					{previewLinkFile ? (
						<Box w="full" bg="trasnparant" py={5} fontWeight="bold">
							{previewLinkFile}
						</Box>
					) : (
						<Box w="full" bg="trasnparant" py={5} fontWeight="bold">
							{fileNamePDF}
						</Box>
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

export default FileInput;
