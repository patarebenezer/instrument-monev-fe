import { GroupBase, Props as SelectProps, Select } from 'chakra-react-select';
import * as React from 'react';

export interface CustomSelectOption {
	label: string;
	value: string;
	isDisabled?: boolean;
}

export type CustomSelectProps<
	CustomSelectOption,
	IsMulti extends boolean = false,
	Group extends GroupBase<CustomSelectOption> = GroupBase<CustomSelectOption>
> = SelectProps<CustomSelectOption, IsMulti, Group>;

export const CustomSelect = <
	CustomSelectOption,
	IsMulti extends boolean = false,
	Group extends GroupBase<CustomSelectOption> = GroupBase<CustomSelectOption>
>({
	...rest
}: SelectProps<CustomSelectOption, IsMulti, Group>) => {
	return (
		<Select
			{...rest}
			instanceId={React.useId()}
			focusBorderColor="GreenPrimary.600"
			colorScheme="green"
			useBasicStyles
			selectedOptionStyle="check"
			options={rest.options}
			styles={{
				menuPortal: (provided) => ({
					...provided,
					zIndex: 9999,
				}),
			}}
			chakraStyles={{
				container: (provided) => ({
					...provided,
					width: 'full',
					maxWidth: ['xs', 'sm', 'full'],
					bgColor: rest.isReadOnly ? 'gray.100' : 'white',
				}),
				control: (provided) => ({
					...provided,
					fontSize: '13px',
				}),
				option: (provided) => ({
					...provided,
					fontSize: '13px',
				}),
				placeholder: (provided) => ({
					...provided,
					fontSize: '13px',
				}),
				noOptionsMessage: (provided) => ({
					...provided,
					fontSize: '13px',
				}),
				multiValueLabel: (provided) => ({
					...provided,
					fontSize: '11px',
				}),
				multiValue: (provided) => ({
					...provided,
					backgroundColor: 'green.100',
					fontSize: '11px',
				}),
				...rest.chakraStyles,
			}}
		/>
	);
};
