/* eslint-disable sonarjs/cognitive-complexity */
/* eslint-disable unicorn/no-nested-ternary */
import {
	Button,
	Icon,
	Spinner,
	Table,
	TableContainer,
	Td,
	Th,
	Thead,
	Tr,
} from '@chakra-ui/react';
import React from 'react';
import { MdCopyAll } from 'react-icons/md';

import useGetCoreInstrument from '@/hooks/newModel/useGetCoreInstrument';
import { useAppToast } from '@/hooks/utils/useAppToast';

import { dataListTokenInstrument } from '@/pages/token';

/**
 * Table token
 * @author Adi Nugraha
 *
 * @this {dataListTokenInstrument[]}
 *
 */
const TableTokenInstrument: React.FC<{
	listToken: dataListTokenInstrument[];
	loading: boolean;
}> = ({ listToken, loading }) => {
	const { infoToast, errorToast } = useAppToast();
	// eslint-disable-next-line unicorn/consistent-function-scoping
	const handleCopyToken = async (token: string) => {
		try {
			await navigator.clipboard.writeText(token);
			infoToast({
				description: 'Token berhasil di copy',
			});
		} catch (error) {
			errorToast({
				description: 'Terdapat kesalahan copy token:' + error,
			});
		}
	};
	const { data: listInstrumentData } = useGetCoreInstrument();

	return (
		<>
			<TableContainer w="auto" border="1px" borderColor="gray.200">
				<Table variant="simple">
					<Thead>
						<Tr>
							<Th>No</Th>
							<Th>ID Instrumen</Th>
							<Th>Kode Instrumen</Th>
							<Th>Nama Kegiatan</Th>
							<Th>Token</Th>
							<Th>Dibuat Pada </Th>
							<Th>Aksi</Th>
						</Tr>
						{loading ? (
							<Tr>
								<Td>
									<Spinner />
								</Td>
							</Tr>
						) : (
							<>
								{listToken?.map((data, index) => (
									<Tr key={data.id}>
										<Td>{index + 1}</Td>
										<Td>{data?.id.split('-')[0]}</Td>
										<Td>{data?.kode_kuisioner}</Td>
										<Td>
											{listInstrumentData?.map((item) =>
												item.kode_kuisioner === data.kode_kuisioner
													? item.name_kuisioner
													: null
											)}
										</Td>
										<Td>{data?.token}</Td>
										<Td>{new Date(data?.created_at).toLocaleDateString()}</Td>
										<Td>
											<Button
												size="sm"
												bg="black"
												color="white"
												_hover={{ color: 'white' }}
												leftIcon={<Icon as={MdCopyAll} color="white" />}
												onClick={() => {
													handleCopyToken(data.token);
												}}
											>
												Copy
											</Button>
										</Td>
									</Tr>
								))}
							</>
						)}
					</Thead>
				</Table>
			</TableContainer>
		</>
	);
};

export default TableTokenInstrument;
