import {
	Box,
	Button,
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
import Cookies from 'js-cookie';
import * as React from 'react';
import { useDropzone } from 'react-dropzone';
import { BiInfoCircle } from 'react-icons/bi';
import { FiDownloadCloud } from 'react-icons/fi';
import { MdCloudUpload } from 'react-icons/md';

import { useAppToast } from '@/hooks/utils/useAppToast';

import { fetchPdfAsFile } from '@/components/ts-form/Image/FileInput';

import { apiImonev } from '@/store/api';
import {
	excelDataAtom,
	loadingReferenceFile,
	optionReferenceFile,
} from '@/store/intrument/form';

export interface ExcelInputProps {
	label?: string;
	initialPreviewExcelURL?: string;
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
	defaultNameFile?: string;
}

const accept = {
	'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': [
		'.xlxs',
	],
	'text/csv': ['.csv'],
	'application/csv': ['.csv'],
	'application/x-csv': ['.csv'],
	'text/comma-separated-values': ['.csv'],
	'text/x-comma-separated-values': ['.csv'],
};

type Reference = HTMLInputElement;

/**
 * File Input with xlsx only
 *
 * @type {*}
 *
 */
const ExcelInput = React.forwardRef<Reference, ExcelInputProps>(
	// eslint-disable-next-line sonarjs/cognitive-complexity
	(props, _reference) => {
		const {
			initialPreviewExcelURL,
			previewLinkFile,
			maxFiles = 1,
			placeholderText,
			label,
			defaultNameFile,
		} = props;

		const {
			field: { onChange, value },
			error,
		} = useTsController<string | object | File | Blob>();

		const [fileData, setFileData] = useAtom(excelDataAtom);

		const xlxsReference = React.useRef(null);
		const { errorToast } = useAppToast();

		const [_optionObject, setOptionObject] = useAtom(optionReferenceFile);
		const [_isLoadOption, setIsLoadOption] = useAtom(loadingReferenceFile);

		const handleFileChange = (file: File) => {
			if (file) {
				const formData = new FormData();
				formData.append('path_reference_file', file, file.name);
				setIsLoadOption(true);

				return Promise.all([
					apiImonev
						.post('/api/v1/form-management/get-json', formData)
						.then((response) => {
							const keys = response.data.data as string[];
							const result = keys.map((key) => {
								return { label: key, value: key };
							});
							setOptionObject([
								{
									label: '[SYSTEM] Provinsi ID',
									value: 'provinsi_id',
								},
								{
									label: '[SYSTEM] Kabupaten ID',
									value: 'kabupaten_id',
								},
								...result,
							]);

							return response.data.data[0];
						})
						.catch((error) => {
							console.error(error);
						})
						.finally(() => {
							return setIsLoadOption(false);
						}),
				]);
			}
		};

		const { getInputProps, getRootProps, fileRejections } = useDropzone({
			accept,
			maxFiles,
			onDrop: (acceptedFiles) => {
				if (acceptedFiles.length > 0) {
					const file = acceptedFiles[0] as File;
					setFileData(file);
					onChange(value);
					handleFileChange(file);
				}
			},
		});

		const [fileNameXLSX, setFileNameXLSX] = React.useState<string>(
			() => previewLinkFile ?? ''
		);

		React.useEffect(() => {
			if (initialPreviewExcelURL) {
				const downloadFile = async () => {
					const gcsUrl =
						process.env.NEXT_PUBLIC_GOOGLE_API_IMONEV + initialPreviewExcelURL;
					const fileName = initialPreviewExcelURL?.split('/')[2].toString();
					const type = fileName.split('.')[1].includes('c')
						? 'application/csv'
						: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

					const pdfFile = await fetchPdfAsFile(gcsUrl, fileName, type);

					if (pdfFile) {
						setFileData(pdfFile);
					} else {
						alert('Failed to fetch Excel file.');
					}
				};

				downloadFile();
			}

			return () => {
				if (fileData) {
					URL.revokeObjectURL(initialPreviewExcelURL ?? '');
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
				setFileNameXLSX(filenames.join(', '));
			}

			return () => {};
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, [fileData, fileNameXLSX]);

		// eslint-disable-next-line unicorn/consistent-function-scoping
		const handleDownloadSampleImage = async () => {
			const response = await apiImonev.get(`/PMP_provinsi.csv`, {
				responseType: 'blob',
			});
			const blob = await response.data;
			const blobUrl = URL.createObjectURL(blob);
			return window.open(blobUrl, '_blank');
		};

		const token = Cookies.get('monev-token');
		const handleDownloadFileReference = async () => {
			try {
				const response = await apiImonev.post(
					'/api/v1/reference/download-reference',
					{
						path: defaultNameFile,
					},
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
						responseType: 'json',
					}
				);

				const url = response.data.url;
				window.open(url, '_blank');
			} catch (error) {
				errorToast({
					title: 'Data tidak ditemukan',
				});
				console.error('Error downloading file:', error);
			}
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
					<input ref={xlxsReference} type="file" {...getInputProps()} />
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
							Unggah file reference instrument Anda saat ini. Ukuran file
							maksimal 20MB dengan tipe csv/xlsx
						</Text>
					</Flex>
					{previewLinkFile ? (
						<Box w="full" bg="trasnparant" py={5} fontWeight="bold">
							{previewLinkFile}
						</Box>
					) : (
						<Box w="full" bg="trasnparant" py={5} fontWeight="bold">
							{defaultNameFile ?? fileNameXLSX}
						</Box>
					)}
				</Flex>

				<Button
					colorScheme="teal"
					size="sm"
					rightIcon={<FiDownloadCloud />}
					onClick={handleDownloadFileReference}
				>
					Recent uploaded
				</Button>

				<Box w="full">
					<FormErrorMessage>{fileRejectionItems}</FormErrorMessage>
					<FormErrorMessage>{error?.errorMessage?.length}</FormErrorMessage>
				</Box>
			</VStack>
		);
	}
);

export default ExcelInput;
