import { Box } from '@chakra-ui/react';
import Head from 'next/head';
import * as React from 'react';

export interface AppLayoutProps {
	children: React.ReactNode;
	pageTitle?: string;
	overridePageTitle?: boolean;
}

const AppLayout: React.FC<AppLayoutProps> = ({
	children,
	pageTitle = '',
	overridePageTitle,
}) => {
	const pageTitleFormatted = overridePageTitle
		? pageTitle
		: `IMONEV | ${pageTitle}`;

	return (
		<>
			<Head>
				<title>{pageTitleFormatted}</title>
			</Head>
			<Box as="main" display="flex" justifyContent="center" bg="#F0FDF3">
				<Box as="main" maxW={3700} w="full" h="100vh" bg="white">
					{children}
				</Box>
			</Box>
		</>
	);
};

export default AppLayout;
