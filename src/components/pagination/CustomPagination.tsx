import { Box, Flex, Text } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import React from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import ReactPaginate from 'react-paginate';

import styles from './custom-pagination.module.css';

import SelectOption from '@/components/select/SelectOption';

import { queryParametersPermohonanAtom } from '@/store/perjadin/permohonan';

type CustomPaginationProps = {
	pageCount: number | false;
	handlePage: ({ selected }: { selected: number }) => void;
	currentPage: number;
	pageSize: number;
	totalData: number;
};

const CustomPagination = ({
	pageCount,
	handlePage,
	currentPage,
	pageSize,
	totalData,
}: CustomPaginationProps) => {
	const [_, setQueryParameter] = useAtom(queryParametersPermohonanAtom);

	return (
		<Flex
			justifyContent="space-between"
			alignItems={{ md: 'center', sm: 'flex-start' }}
			h="50px"
			mt={4}
			mx={4}
			flexDirection={{ md: 'row', sm: 'column' }}
		>
			<Flex width="250px" alignItems="center">
				<Text fontSize="sm" w="60%">
					Baris per halaman
				</Text>
				<Box w="25%">
					<SelectOption
						isDisabled={true}
						options={[{ value: 10, label: 10 }]}
						isMulti={false}
						isCustomData={true}
						setValue={setQueryParameter}
						name="perPage"
						returnString={true}
						fullWidth={true}
						placeholder={pageSize}
					/>
				</Box>
			</Flex>
			<Flex alignItems="center" gap={3}>
				<Flex>
					{currentPage * pageSize + 1}-
					{Math.min((currentPage + 1) * pageSize, totalData)}
					<Box color="gray" ml={1}>
						dari {totalData} User
					</Box>
				</Flex>
				<ReactPaginate
					previousLabel={<FiChevronLeft />}
					nextLabel={<FiChevronRight />}
					pageCount={pageCount === false ? 0 : pageCount}
					marginPagesDisplayed={2}
					onPageChange={handlePage}
					containerClassName={`${styles.pagination}  hide-pagination`}
					activeClassName="active"
					disabledClassName={styles.paginationDisabled}
					pageRangeDisplayed={pageSize}
					pageClassName={styles.hidePageNumber}
					forcePage={currentPage}
				/>
			</Flex>
		</Flex>
	);
};

export default CustomPagination;
