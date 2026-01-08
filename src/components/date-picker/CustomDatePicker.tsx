import { Box, Input, Menu } from '@chakra-ui/react';
import React from 'react';
import ReactCalendar from 'react-calendar';
import { Value } from 'react-calendar/dist/cjs/shared/types';

type DateType = 'selected' | 'start' | 'end';

type CustomDatePickerProps = {
	title: string;
	selectedDate: Date;
	isMenuOpen: boolean;
	handleChange: (date: Date, type: DateType) => void;
	handleOpenCalender: (data: boolean, type: DateType) => void;
	type: DateType;
};
const customStyle = {
	'.react-calendar': {
		border: '1px solid #cbd5e0',
		borderRadius: 'md',
		boxShadow: 'md',
		fontFamily: 'body',
		fontSize: 'sm',
		width: '100%',
		maxWidth: '',
		margin: 'auto',
	},
	'.react-calendar__navigation': {
		marginBottom: '1rem',
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center',
		px: '1rem',
	},
	'.react-calendar__viewContainer': {
		px: '1rem',
	},
	'.react-calendar__month-view__weekdays': {
		textTransform: 'uppercase',
		fontWeight: 'semibold',
		fontSize: 'xs',
		color: 'gray.500',
	},
	'.react-calendar__tile': {
		background: 'transparent',
		color: 'gray.700',
		'&:hover': {
			background: 'gray.50',
		},
		'&:disabled': {
			color: 'gray.400',
		},
		'&.react-calendar__tile--active': {
			background: 'green.100',
			color: 'green.700',
			'&:hover': {
				background: 'green.200',
			},
		},
	},
	'.react-calendar__navigation__label': {
		fontWeight: 'semibold',
		fontSize: 'sm',
		color: 'gray.700',
		gap: '4px',
	},
};

const CustomDatePicker = ({
	title,
	selectedDate,
	isMenuOpen,
	handleChange,
	handleOpenCalender,
	type,
}: CustomDatePickerProps) => {
	return (
		<Menu>
			<Input
				variant="outline"
				borderColor="green.500"
				color="green.500"
				fontWeight="500"
				w="100%"
				value={selectedDate ? selectedDate.toLocaleDateString() : title}
				onClick={() => handleOpenCalender(true, type)}
				readOnly
			/>
			<Box p={isMenuOpen ? '4' : ''} sx={customStyle}>
				{isMenuOpen && (
					<ReactCalendar
						onChange={(date: Value) => handleChange(date as Date, type)}
						value={selectedDate}
					/>
				)}
			</Box>
		</Menu>
	);
};

export default CustomDatePicker;
