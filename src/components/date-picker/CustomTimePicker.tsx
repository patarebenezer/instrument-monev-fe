import { Box, Icon } from '@chakra-ui/react';
import React from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import ReactTimePicker from 'react-time-picker';

import 'react-time-picker/dist/TimePicker.css';

type CustomTimePickerProps = {
	time: string | null;
	handleTimeChange: (time: string | null, type: string) => void;
	type: string;
};

const CustomTimePicker = ({
	time,
	handleTimeChange,
	type,
}: CustomTimePickerProps) => {
	return (
		<Box>
			<ReactTimePicker
				format="HH:mm"
				disableClock={true} // to disable clock
				clearIcon={<Icon as={IoCloseOutline} size={18} />} // to remove clear button
				value={time}
				onChange={(newTime) => handleTimeChange(newTime, type)}
			/>
		</Box>
	);
};

export default CustomTimePicker;
