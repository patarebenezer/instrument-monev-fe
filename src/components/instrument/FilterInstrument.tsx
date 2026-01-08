import { Button, Flex, Icon, Text, Tooltip } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import React from 'react';
import { MdOutlineSync } from 'react-icons/md';

import SearchBar from '@/components/search/SearchBar';
import SelectOption from '@/components/select/SelectOption';

import { queryParametersPermohonanAtom } from '@/store/perjadin/permohonan';

import { ItemInstrument } from '@/types/instrument';

interface FilterInstrumentProps {
	isDetail: boolean;
	setSearchTerm: (value: string) => void;
	data?: ItemInstrument[];
	isToken?: boolean;
	isUserConfig?: boolean;
	totalData?: number;
	currentTotalData?: number;
	handleAddMoreData?: () => void;
}

/**
 * Component main filtering instrument, token
 *
 * @summary This filter for instrument on main parameter and detail on main parameter
 * @param {*} { isDetail, setSearchTerm, data }
 * @return {*}
 */

const FilterInstrument: React.FC<Readonly<FilterInstrumentProps>> = ({
	totalData,
	currentTotalData,
	handleAddMoreData,
	isUserConfig,
	isToken,
	isDetail,
	setSearchTerm,
}) => {
	const [queryParameters, setQueryParameters] = useAtom(
		queryParametersPermohonanAtom
	);

	const { status, sort } = queryParameters;

	const sortFilterOptions = [
		{ value: 'asc', label: 'A-Z Terbaru' },
		{ value: 'desc', label: 'Z-A Lama' },
	];

	return (
		<Flex
			alignItems="center"
			justifyContent="space-between"
			flexDirection={{ md: 'row', sm: 'column' }}
			w="full"
			flexWrap="wrap"
		>
			<Flex
				gap={4}
				w="full"
				alignItems="center"
				flexDirection={['column', 'row', 'row', 'row']}
			>
				<Text fontSize={['xl', '2xl', '2xl', '2xl']} fontWeight="500">
					Filter
				</Text>
				<SearchBar
					isUserConfig={isUserConfig}
					isToken={isToken}
					setSearchTerm={setSearchTerm}
				/>
				{isUserConfig && (
					<Tooltip
						label={`Tambah data user ${currentTotalData}/${totalData}`}
						placement="bottom-end"
					>
						<Button
							h="7"
							onClick={handleAddMoreData}
							bg="transparent"
							_hover={{ bg: 'transparent' }}
						>
							<Icon
								as={MdOutlineSync}
								color="GreenPrimary.400"
								_hover={{ color: 'black' }}
								w={[7]}
								h={[7]}
							/>
						</Button>
					</Tooltip>
				)}
			</Flex>
			<Flex
				display={isDetail ? 'none' : 'block'}
				gap={4}
				flexDirection={{ xl: 'row', md: 'row', sm: 'column' }}
				w={{ xl: 'auto', md: '100%', sm: '100%' }}
			>
				{isDetail && (
					<>
						<SelectOption
							placeholder="Status"
							options={['Sudah Terisi', 'Belum Terisi', 'Sedang Terisi']}
							isMulti
							name="status"
							selectValue={status}
							setValue={setQueryParameters}
						/>
						<SelectOption
							placeholder="A-Z Terbaru"
							options={sortFilterOptions}
							isCustomData={true}
							isMulti={false}
							name="sort"
							selectValue={sort}
							setValue={setQueryParameters}
						/>
					</>
				)}
			</Flex>
		</Flex>
	);
};

export default FilterInstrument;
