import {
	Box,
	Table,
	TableContainer,
	Tbody,
	Td,
	Th,
	Thead,
	Tr,
} from '@chakra-ui/react';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

import useGetUserInstrument from '@/hooks/newModel/useGetUserInstrument';
import { useAppToast } from '@/hooks/utils/useAppToast';

import { customScrollbarStyles } from '@/components/dashboard/DashboardUser';
import NoComponent from '@/components/instrument/NoComponent';
import TableActionsIntrument from '@/components/instrument/TableActionsIntrument';
import CustomPagination from '@/components/pagination/CustomPagination';

import { apiImonev } from '@/store/api';
import { InstrumentNewModel } from '@/store/intrument/newModelInstrument';
import { queryParametersPermohonanAtom } from '@/store/perjadin/permohonan';

interface TableInstrumentProps {
	id?: string | string[];
	handleTambahComponent?: () => void;
}

/**
 * ## Table Instrument
 * @author Adi Nugraha
 *
 * @abstract
 * for get all submition user for specific instrument
 *
 * @property
 * parameter to triger all data of submition is:
 * - by query instrument id ``IM01, IM02, IM03 ....etc``
 * - also trigered with useQuery hook ``useGetUserInstrument()``
 *
 * @param {TableInstrumentProps} {
 * 	id,
 * 	handleTambahComponent,
 * }
 * @return {*}
 */
const TableInstrument = ({
	id,
	handleTambahComponent,
}: TableInstrumentProps) => {
	const router = useRouter();
	const { successToast, errorToast } = useAppToast();

	const { instrumentId } = router.query;

	const {
		data: listData,
		refetch: refetchListData,
		isLoading,
	} = useGetUserInstrument();

	const [queryParameters, setQueryParameters] = useAtom(
		queryParametersPermohonanAtom
	);

	const { page, perPage } = queryParameters;

	const pageCount =
		listData !== undefined && Math.ceil([listData].length / perPage);

	const newData = listData;

	const handlePage = ({ selected }: { selected: number }) => {
		setQueryParameters((previous) => ({ ...previous, page: selected }));
	};

	const deleteInstrument = async ({
		kode,
		id,
	}: {
		kode: string;
		id: string;
	}) => {
		await apiImonev
			.delete(`/api/v1/automate_instrument/${kode}/${id}`, {
				headers: {
					Authorization: 'Bearer ' + Cookies.get('monev-token'),
				},
			})
			.then(() => {
				successToast({
					title: 'Delete instrument success',
				});
				refetchListData();
				return true;
			})
			.catch(() => {
				apiImonev
					.delete(`/api/v1/delete-instrument/${kode}/${id}`, {
						headers: {
							Authorization: 'Bearer ' + Cookies.get('monev-token'),
						},
					})
					.then(() => {
						successToast({
							title: 'Delete instrument success',
						});
						refetchListData();
						return true;
					})
					.catch(() => {
						errorToast({
							description: 'Terjadi kesalahan',
						});
						return false;
					});
			});
	};

	const handleDeleteSubmission = (data: InstrumentNewModel) => {
		if (instrumentId) {
			const id = data.id;
			deleteInstrument({
				kode: instrumentId.toString(),
				id: id,
			});
		}
	};

	useEffect(() => {
		if (id) {
			refetchListData();
		}
		return () => {};
	}, [id, queryParameters, refetchListData]);

	return (
		<>
			{newData === undefined || newData === null || newData?.length === 0 ? (
				<Box>
					<NoComponent
						router={router}
						isLoading={isLoading}
						handleTambahComponent={handleTambahComponent}
					/>
				</Box>
			) : (
				<>
					<TableContainer
						css={customScrollbarStyles}
						overflowX="auto"
						w="full"
						border="1px"
						borderColor="gray.200"
					>
						<Table variant="simple" h="auto">
							<Thead>
								<Tr>
									<Th>No</Th>
									<Th>ID Instrumen</Th>
									<Th>Jenis Program</Th>
									<Th>ID Form Pengajuan</Th>
									<Th>Tanggal Update</Th>
									<Th>Status</Th>
									<Th>Aksi</Th>
								</Tr>
							</Thead>
							<Tbody>
								{newData?.map((data, index) => {
									return (
										<Tr key={data?.id}>
											<Td>{index + 1}</Td>
											<Td>{data?.id.split('-')[0]}</Td>
											<Td>{data?.nama_kuisioner?.replaceAll('_', ' ')}</Td>
											<Td>{data?.submission_id}</Td>
											<Td>{new Date(data?.created_at).toLocaleDateString()}</Td>
											<Td>{data?.status ?? ''}</Td>
											<Td>
												<TableActionsIntrument
													data={data}
													handleDeleteSubmission={handleDeleteSubmission}
												/>
											</Td>
										</Tr>
									);
								})}
							</Tbody>
						</Table>
					</TableContainer>
					<Box>
						{pageCount !== undefined && listData !== undefined && (
							<CustomPagination
								pageCount={pageCount}
								handlePage={handlePage}
								currentPage={page}
								pageSize={perPage}
								totalData={[listData].length}
							/>
						)}
					</Box>
				</>
			)}
		</>
	);
};

export default TableInstrument;
