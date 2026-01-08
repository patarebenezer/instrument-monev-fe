import { Box, Flex, Show, Text } from '@chakra-ui/react';

import { Biodata } from '@/types/biodata';

interface UserInfo {
	user: Biodata | null;
}

const DasboardComponent = ({ user }: UserInfo) => {
	return (
		<Show above="md">
			<Flex flexDir="row" w="full" whiteSpace="pre-wrap">
				<Box display="flex" flexDir="row" w="full">
					Selamat Datang <span> </span>
					<Text fontWeight="bold">{user?.fullName}..!</Text>
				</Box>
			</Flex>
		</Show>
	);
};

export default DasboardComponent;
