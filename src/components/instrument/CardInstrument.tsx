import {
	Box,
	Flex,
	Grid,
	GridItem,
	Image,
	Text,
	UseImageProps,
} from '@chakra-ui/react';
import React from 'react';

interface CardInstrumentProps {
	name: string;
	icon: UseImageProps;
	totalItem: string[];
}

const CardInstrument = (dataCard: CardInstrumentProps | undefined) => {
	return (
		<Grid templateColumns="repeat(5, 1fr)" gap={3}>
			{[dataCard]?.map((value, key) => (
				<GridItem key={key} colSpan={2} h="10" bg="white">
					<Flex flexDir="column" w="full">
						<Flex flexDir="row" w="full">
							<Image
								src={value?.icon?.src}
								width={20}
								height={20}
								alt={`icon${value?.name}`}
							/>
							<Text fontSize="xl" as="b">
								{value?.name}
							</Text>
						</Flex>
						<Flex flexDir="row" w="full">
							{value?.totalItem?.map((data, index) => (
								<Box key={index} border="1px solid black" w={30}>
									{data}
								</Box>
							))}
						</Flex>
					</Flex>
				</GridItem>
			))}
		</Grid>
	);
};

export default CardInstrument;
