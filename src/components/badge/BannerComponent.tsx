import {
	Alert,
	AlertDescription,
	AlertIcon,
	AlertTitle,
	Box,
	Button,
	CloseButton,
	useDisclosure,
} from '@chakra-ui/react';
import React, { ReactNode } from 'react';

interface BannerComponentProps {
	title: string;
	marginY?: number;
	marginX?: number;
	description: string | ReactNode;
	isDefaultOpen?: boolean;
	statusBanner:
		| 'loading'
		| 'error'
		| 'info'
		| 'warning'
		| 'success'
		| undefined;
}

const BannerComponent = (props: BannerComponentProps) => {
	const { statusBanner, title, description, marginY } = props;
	const {
		isOpen: isVisible,
		onClose,
		onOpen,
	} = useDisclosure({ defaultIsOpen: true });

	return isVisible ? (
		<Alert status={statusBanner} mb={2} my={marginY}>
			<Box w="full">
				<AlertTitle mb={3} fontSize="xl" display="flex">
					<AlertIcon alignItems="start" />
					{title}
				</AlertTitle>
				<AlertDescription>{description}</AlertDescription>
			</Box>
			<CloseButton
				alignSelf="flex-start"
				position="relative"
				right={-1}
				top={-1}
				onClick={onClose}
			/>
		</Alert>
	) : (
		<Button display="none" onClick={onOpen}></Button>
	);
};

export default BannerComponent;
