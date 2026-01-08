import {
	Box,
	Flex,
	Tab,
	TabList,
	TabPanel,
	TabPanels,
	Tabs,
} from '@chakra-ui/react';
import React from 'react';

import ProfileDetails from '@/components/profile/ProfileDetails';
import ProfilePhoto from '@/components/profile/ProfilePhoto';
import ProfileTTD from '@/components/profile/ProfileTTD';

import { Biodata } from '@/types/biodata';

interface ProfileComponentProps {
	user: Biodata | null;
}

const ProfileComponent = ({ user }: ProfileComponentProps) => {
	return (
		<Box width="100%">
			<Flex
				flexDir={['column', 'column', 'column', 'row']}
				py={10}
				w="full"
				gap={2}
			>
				<ProfilePhoto user={user} />
				<Tabs variant="enclosed" w="100%">
					<TabList
						flex={1}
						w="full"
						overflowY="hidden"
						overflowX={['scroll', 'auto', 'auto', 'auto']}
					>
						<Tab
							minW="fit-content"
							boxSize={['10', '10', '12', '12']}
							_selected={{ bg: 'white', color: 'gray.800' }}
							bg="gray.200"
							fontSize={['sm', 'sm', 'md', 'md']}
							fontWeight={[300, 500]}
							color="gray.400"
						>
							Biodata
						</Tab>
						<Tab
							minW="fit-content"
							boxSize={['10', '10', '12', '12']}
							_selected={{ bg: 'white', color: 'gray.800' }}
							bg="gray.200"
							fontSize={['sm', 'sm', 'md', 'md']}
							fontWeight={[300, 500]}
							color="gray.400"
						>
							Tanda Tangan Digital
						</Tab>
					</TabList>
					<TabPanels bg="white">
						<TabPanel>
							<ProfileDetails user={user} />
						</TabPanel>
						<TabPanel>
							<ProfileTTD />
						</TabPanel>
					</TabPanels>
				</Tabs>
			</Flex>
		</Box>
	);
};

export default ProfileComponent;
