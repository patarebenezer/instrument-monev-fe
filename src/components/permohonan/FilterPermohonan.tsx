import { Flex, Text } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import React, { useState } from 'react';

import { useJenisProgram } from '@/hooks/perjadin/useJenisProgram';

import SearchBar from '@/components/search/SearchBar';
import SelectOption from '@/components/select/SelectOption';

import { queryParametersPermohonanAtom } from '@/store/perjadin/permohonan';

const FilterPermohonan = () => {
	const [, setSearchTerm] = useState<string>('');
	const { data: optionsJenisProgram, isLoading: isLoadingJenisProgram } =
		useJenisProgram();

	const [queryParameters, setQueryParameters] = useAtom(
		queryParametersPermohonanAtom
	);

	const { status, jenisProgram, sort } = queryParameters;

	const sortFilterOptions = [
		{ value: 'asc', label: 'A-Z Terbaru' },
		{ value: 'desc', label: 'Z-A Lama' },
	];

	return (
		<Flex
			alignItems="center"
			justifyContent="space-between"
			flexDirection={['column', 'column', 'row', 'row']}
			w="full"
			gap={4}
			flexWrap="wrap"
		>
			<Flex
				gap={4}
				alignItems="center"
				flexDirection="row"
				w={['full', 'full', 'auto', 'auto']}
			>
				<Text fontSize={['md', 'md', '2xl', '2xl']} fontWeight="500">
					Filter
				</Text>
				<SearchBar setSearchTerm={setSearchTerm} />
			</Flex>
			<Flex
				gap={4}
				flexDirection={['column', 'column', 'row', 'row']}
				w={['full', 'full', 'auto', 'auto']}
			>
				<SelectOption
					placeholder="Jenis Program"
					options={optionsJenisProgram}
					isLoading={isLoadingJenisProgram}
					name="jenisProgram"
					selectValue={jenisProgram}
					setValue={setQueryParameters}
				/>
				<SelectOption
					placeholder="Status"
					options={['Sudah Terisi', 'Belum Terisi', 'Sedang Terisi']}
					isLoading={false}
					name="status"
					selectValue={status}
					setValue={setQueryParameters}
				/>
				<SelectOption
					placeholder="A-Z Terbaru"
					options={sortFilterOptions}
					isCustomData={true}
					name="sort"
					selectValue={sort}
					setValue={setQueryParameters}
				/>
			</Flex>
		</Flex>
	);
};

export default FilterPermohonan;
