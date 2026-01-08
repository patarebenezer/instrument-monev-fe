import { Box, Spinner, Text } from '@chakra-ui/react';

import UnauthedAppLayout from '@/components/layouts/public/UnauthedAppLayout';

import { NextPageWithLayout } from '@/types/declarations/page';

/**
 * use hook next-auth signIn here
 * with call api IMONEV to syncronize data using
 * response email
 *
 * @return {ReactNode}
 */

const Page: NextPageWithLayout = () => {
	return (
		<div>
			<Box
				m={4}
				display="flex"
				justifyContent="center"
				flexDir="column"
				textAlign="center"
				alignItems="center"
				p={4}
				rounded="md"
			>
				<Text mb={5} color="black" fontSize="md">
					Harap tunggu, sedang memvalidasi akun anda
				</Text>
				<Spinner position="relative" size="md" />
			</Box>
		</div>
	);
};

Page.getLayout = (page) => {
	return <UnauthedAppLayout pageTitle="Validate">{page}</UnauthedAppLayout>;
};

export default Page;
