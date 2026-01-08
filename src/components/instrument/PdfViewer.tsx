/* eslint-disable unicorn/no-useless-spread */
import { Box } from '@chakra-ui/react';
import React, { useCallback, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';

import 'react-pdf/dist/esm/Page/AnnotationLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

type Props = {
	pdfUrl: string;
	totalPage: number;
};

const PdfViewer = ({ pdfUrl, totalPage }: Props) => {
	const [numberPages, setNumberPages] = useState<number | null>(null);

	const onDocumentLoadSuccess = useCallback(() => {
		setNumberPages(totalPage);
	}, [totalPage]);

	return (
		<Box w="full" h="full">
			<Document
				options={{
					standardFontDataUrl: `https://unpkg.com/pdfjs-dist@${pdfjs.version}/standard_fonts`,
					cMapPacked: true,
				}}
				file={pdfUrl}
				onLoadSuccess={() => onDocumentLoadSuccess()}
			>
				{numberPages !== null &&
					[...Array.from({ length: numberPages })].map((_, index) => (
						<Page key={`page_${index + 1}`} pageNumber={index + 1} />
					))}
			</Document>
		</Box>
	);
};

export default PdfViewer;
