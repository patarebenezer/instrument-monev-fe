import {
	Checkbox,
	CheckboxProps,
	Flex,
	FormControl,
	FormErrorMessage,
	Icon,
	IconButton,
	Text,
	Tooltip,
} from '@chakra-ui/react';
import { useTsController } from '@ts-react/form';
import { useSetAtom } from 'jotai';
import { BiArrowToRight } from 'react-icons/bi';

import { BaseFieldProps } from '@/components/ts-form/types/base_field_props';

import { selectedCheckbox } from '@/store/intrument/form';

interface CheckboxInputProps extends BaseFieldProps {
	checkboxProps?: CheckboxProps;
	isHaveAnotherPage?: boolean;
	handleOpen?: () => void;
}

const CheckboxInput = (props: CheckboxInputProps) => {
	const { label, checkboxProps, isHaveAnotherPage, handleOpen } = props;
	const setCheckItemInput = useSetAtom(selectedCheckbox);

	const {
		field: { onChange, value },
		error,
	} = useTsController<boolean>();

	return (
		<FormControl isInvalid={!!error}>
			<Flex py={3} alignItems="center" gap={4}>
				<Checkbox
					{...checkboxProps}
					onChange={(event) => {
						onChange(event.target.checked);
						setCheckItemInput(event.target.checked);
					}}
					colorScheme="green"
					isChecked={value}
					checked={value}
				/>
				<Text fontSize="sm" fontWeight="light">
					{label}
				</Text>
				{value === true && isHaveAnotherPage && (
					<Tooltip
						label="Petakan data referensi dengan pertanyaan"
						placement="right-start"
					>
						<IconButton
							aria-label="see-detail"
							type="button"
							bg="transparent"
							_hover={{
								bg: 'transparent',
							}}
							onClick={() => {
								!!handleOpen && handleOpen();
							}}
							icon={
								<Icon
									as={BiArrowToRight}
									boxSize="6"
									color="green"
									_hover={{ color: 'black' }}
								/>
							}
						/>
					</Tooltip>
				)}
			</Flex>
			<FormErrorMessage>{error?.errorMessage}</FormErrorMessage>
		</FormControl>
	);
};
export default CheckboxInput;
