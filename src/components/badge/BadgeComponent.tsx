import { Badge, Flex, Text } from '@chakra-ui/react';
import React from 'react';

type BadgeComponentProps = {
	icon: React.ReactElement;
	text: string;
	color: string;
};

const BadgeComponent = ({ icon: Icon, text, color }: BadgeComponentProps) => {
	return (
		<Badge
			colorScheme={color}
			variant="outline"
			borderRadius="md"
			textTransform="none"
			px="2"
			py="1"
		>
			<Flex alignItems="center" gap="2">
				{Icon}
				<Text>{text}</Text>
			</Flex>
		</Badge>
	);
};

export default BadgeComponent;
