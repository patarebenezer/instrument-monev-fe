import { Box, Flex, IconButton } from '@chakra-ui/react';
import { Select, SingleValue } from 'chakra-react-select';
import { useAtom } from 'jotai';
import React, { useId } from 'react';
import { MdOutlineClear } from 'react-icons/md';

import useGetCoreInstrument from '@/hooks/newModel/useGetCoreInstrument';

import SelectRegion, {
	customStyles,
	OptionType,
} from '@/components/select/SelectRegion';

import { queryParametersFilterDashboard } from '@/store/perjadin/permohonan';

/**
 *
 * filtering for data on dashboard
 * @returns {*}
 */

const FilterDataDashboard = () => {
	const randomId = useId();
	const { data: listInstrumentData } = useGetCoreInstrument();
	const [queryParameters, setQueryParameters] = useAtom(
		queryParametersFilterDashboard
	);

	const { jenisInstrument, regionInstrument } = queryParameters;

	return (
		<Flex
			alignItems="center"
			justifyContent="space-between"
			flexDirection={{ md: 'row', sm: 'column' }}
			gap={4}
			w="full"
			flexWrap="wrap"
		>
			<Flex
				gap={4}
				flexDirection={{ xl: 'row', md: 'row', sm: 'column' }}
				width="full"
			>
				<Box w={['full', 'full', 'fit-content', 'fit-content']}>
					<Select
						instanceId={randomId + 'profince'}
						chakraStyles={customStyles}
						inputId={randomId + 'profince'}
						value={
							jenisInstrument?.label.length === 0
								? {
										label: 'List Data Instrument',
										value: 'List Data Instrument',
								  }
								: {
										label: jenisInstrument?.label,
										value: jenisInstrument?.value,
								  }
						}
						useBasicStyles
						onChange={(newValue: SingleValue<object | OptionType>) => {
							if (newValue !== null) {
								const value = (newValue as OptionType).value;
								const label = (newValue as OptionType).label;
								if (label && value) {
									setQueryParameters({
										...queryParameters,
										jenisInstrument: {
											label: label,
											value: value,
										},
									});
								}
							}
						}}
						placeholder="Semua Instrument"
						options={
							listInstrumentData
								? listInstrumentData.map((data) => {
										return {
											value: data.kode_kuisioner,
											label: data.name_kuisioner,
										};
								  })
								: [{ value: '', label: '' }]
						}
						isMulti={false}
					/>
				</Box>
				<SelectRegion
					label=""
					placeholder="Pilih Provinsi"
					options={[{ value: '', label: '' }]}
					defaultValue={regionInstrument}
				/>
				{((!!jenisInstrument && jenisInstrument.label.length > 0) ||
					(!!regionInstrument && regionInstrument.label.length > 0)) && (
					<IconButton
						variant="outline"
						colorScheme="teal"
						aria-label="Call Sage"
						onClick={() =>
							setQueryParameters({
								jenisInstrument: { label: '', value: '' },
								regionInstrument: { label: '', value: '' },
							})
						}
						fontSize="20px"
						icon={<MdOutlineClear />}
					/>
				)}
			</Flex>
		</Flex>
	);
};

export default FilterDataDashboard;
