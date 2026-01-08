import { Icon, Input, InputGroup, InputLeftElement } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import React, { useEffect, useState } from 'react';
import { BiSearch } from 'react-icons/bi';

import { queryParametersPermohonanAtom } from '@/store/perjadin/permohonan';

interface SearchBarProps {
	queryParameters?: string | null;
	isToken?: boolean;
	isUserConfig?: boolean;
	setSearchTerm: (value: string) => void;
}

const SearchBar = ({
	isUserConfig,
	isToken,
	setSearchTerm,
}: SearchBarProps) => {
	const [inputSearch, setInputSearch] = useState<string>('');
	const [, setQueryParameters] = useAtom(queryParametersPermohonanAtom);

	useEffect(() => {
		if (inputSearch.length > 1) {
			setSearchTerm(inputSearch);
		} else {
			setSearchTerm('');
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [inputSearch]);

	return (
		<InputGroup
			border="1px"
			borderColor="black"
			w="full"
			borderRadius="md"
			borderLeftRadius="lg"
			size={['sm', 'sm', 'md', 'md']}
		>
			<InputLeftElement
				pointerEvents="none"
				bg="black"
				borderLeftRadius="md"
				height="full"
				px={2}
			>
				<Icon w="20px" h="20px" as={BiSearch} color="white" />
			</InputLeftElement>
			<Input
				w="full"
				type="text"
				border="none"
				placeholder={
					isToken
						? 'Cari kode instrument disini...'
						: // eslint-disable-next-line unicorn/no-nested-ternary
						isUserConfig
						? 'Cari nama user disini...'
						: 'Cari instrumen disini...'
				}
				ml="2rem"
				onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
					setInputSearch(event.target.value);
					setQueryParameters((previous) => ({
						...previous,
						queryParameters: event.target.value,
					}));
				}}
				value={inputSearch ?? ''}
			/>
		</InputGroup>
	);
};

export default SearchBar;
