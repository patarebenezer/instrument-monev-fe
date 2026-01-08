import { Box, Flex, Spinner, Text } from '@chakra-ui/react';
import { useAtomValue } from 'jotai';
import React from 'react';
import {
	Area,
	AreaChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts';

import { desktopModeAtom } from '@/store/UI';

import { DataDashboard, UserTokenInstrument } from '@/types/dataDashboard';

interface ChartProps {
	isInstrument?: boolean;
	data?: DataDashboard[];
	dataToken?: UserTokenInstrument[];
	isTokenUser?: boolean;
	isLoading: boolean;
}

/**
 * Chart Component
 *
 * @param {*} {
 * 	isInstrument,
 * 	isTokenUser,
 * 	data,
 * dataToken
 * }
 * @return {*}
 */

const ChartPage: React.FC<ChartProps> = ({
	isInstrument,
	isTokenUser,
	data,
	dataToken,
}) => {
	const desktopMode = useAtomValue(desktopModeAtom);

	const processedDataInstrument = data?.reduce(
		(result: Record<string, DataDashboard[]>, item) => {
			const date = item.jotform_created_at.split('T')[0];
			if (!result[date]) {
				result[date] = [];
			}
			result[date].push(item);
			return result;
		},
		{}
	);

	const processedData = dataToken?.reduce(
		(result: Record<string, UserTokenInstrument[]>, item) => {
			const date = item.created_at.split('T')[0];
			if (!result[date]) {
				result[date] = [];
			}
			result[date].push(item);
			return result;
		},
		{}
	);

	const chartDataInstrument = processedDataInstrument
		? Object.keys(processedDataInstrument).map((date) => ({
				date,
				value: processedDataInstrument[date].length,
				description: processedDataInstrument[date]
					.map(
						(item) =>
							`${item.kode_kuisioner}\n${item.kode_kuisioner?.toString() ?? ''}`
					)
					.join('\n'),
		  }))
		: [];

	const chartDataToken = processedData
		? Object.keys(processedData).map((date) => ({
				date,
				value: processedData[date].length,
				description: processedData[date]
					.map((item) => `${item.kode_kuisioner}\n${item.form_name}`)
					.join('\n'),
		  }))
		: [];

	return (
		<>
			{isInstrument && (
				<Box
					display="flex"
					justifyContent="center"
					alignItems="center"
					flexDir="column"
					maxW={[350, 530, 830, 1200]}
				>
					{chartDataInstrument.length === 0 ? (
						<Flex
							align="center"
							justify="center"
							h="full"
							position="relative"
							display="flex"
							width="full"
							backgroundColor="rgba(255, 255, 255, 0.7)"
							zIndex={9999}
						>
							<Box>
								<Spinner m={4} h={16} w={16} />
							</Box>
						</Flex>
					) : (
						<>
							<Text fontSize={['md', 'md', 'xl', 'xl']} fontWeight="bold">
								Total Data Kusioner
							</Text>
							<ResponsiveContainer
								width={desktopMode ? 1200 : 350}
								height={250}
							>
								<AreaChart
									width={desktopMode ? 1200 : 350}
									height={250}
									data={chartDataInstrument}
									margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
								>
									<defs>
										<linearGradient
											id="colorInstrument"
											x1="0"
											y1="0"
											x2="0"
											y2="1"
										>
											<stop offset="5%" stopColor="#37A169" stopOpacity={0.8} />
											<stop offset="95%" stopColor="#37A169" stopOpacity={0} />
										</linearGradient>
									</defs>
									<XAxis
										dataKey="date"
										domain={['auto', 'auto']}
										tickFormatter={(tick) =>
											new Date(tick).toLocaleDateString()
										}
									/>
									<YAxis />
									<Tooltip
										labelFormatter={(label) => `Tanggal: ${label}`}
										contentStyle={{ backgroundColor: '#f5f5f5' }}
										formatter={(value, name, props) => [
											value,
											(name = 'Total Submition'),
											props.payload?.description || '',
										]}
									/>
									<Area
										type="monotone"
										dataKey="value"
										stroke="#37A169"
										fillOpacity={1}
										fill="url(#colorInstrument)"
									/>
								</AreaChart>
							</ResponsiveContainer>
						</>
					)}
				</Box>
			)}
			{isTokenUser && Array.isArray(dataToken) && (
				<Box
					display="flex"
					justifyContent="center"
					alignItems="center"
					flexDir="column"
					maxW={[350, 530, 830, 1200]}
				>
					{chartDataToken.length === 0 ? (
						<Flex
							align="center"
							justify="center"
							h="full"
							position="relative"
							display="flex"
							width="full"
							backgroundColor="rgba(255, 255, 255, 0.7)"
							zIndex={9999}
						>
							<Box>
								<Spinner m={4} h={16} w={16} />
							</Box>
						</Flex>
					) : (
						<>
							<Text fontSize={['md', 'md', 'xl', 'xl']} fontWeight="bold">
								Total User Registrasi
							</Text>
							<ResponsiveContainer
								width={desktopMode ? 1200 : 350}
								height={250}
							>
								<AreaChart
									width={desktopMode ? 1200 : 350}
									height={250}
									data={chartDataToken}
									margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
								>
									<defs>
										<linearGradient
											id="colorInstrument"
											x1="0"
											y1="0"
											x2="0"
											y2="1"
										>
											<stop offset="5%" stopColor="#37A169" stopOpacity={0.8} />
											<stop offset="95%" stopColor="#37A169" stopOpacity={0} />
										</linearGradient>
									</defs>
									<XAxis
										dataKey="date"
										domain={['auto', 'auto']}
										tickFormatter={(tick) =>
											new Date(tick).toLocaleDateString()
										}
									/>
									<YAxis />

									<Tooltip
										labelFormatter={(label) => `Tanggal: ${label}`}
										contentStyle={{ backgroundColor: '#f5f5f5' }}
										formatter={(value, name, props) => {
											return [
												value,
												(name = 'Total Submition'),
												props.payload?.description || '',
											];
										}}
									/>
									<Area
										type="monotone"
										dataKey="value"
										stroke="#37A169"
										fillOpacity={1}
										fill="url(#colorInstrument)"
									/>
								</AreaChart>
							</ResponsiveContainer>
						</>
					)}
				</Box>
			)}
		</>
	);
};

export default ChartPage;
