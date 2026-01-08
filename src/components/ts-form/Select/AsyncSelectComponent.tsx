import { AsyncProps, AsyncSelect, GroupBase } from 'chakra-react-select';
import * as React from 'react';

export interface CustomAsyncSelectOption {
	label: string;
	value: string;
	isDisabled?: boolean;
}

export type AsyncSelectProps<
	CustomAsyncSelectOption,
	IsMulti extends boolean = false,
	Group extends GroupBase<CustomAsyncSelectOption> = GroupBase<CustomAsyncSelectOption>
> = AsyncProps<CustomAsyncSelectOption, IsMulti, Group>;
/**
 * Async select from API
 * @author Rohmad Eko Wahyudi
 }
 */
export const CustomAsyncSelect = <
	CustomSelectAsyncOption,
	IsMulti extends boolean,
	Group extends GroupBase<CustomSelectAsyncOption> = GroupBase<CustomSelectAsyncOption>
>({
	loadOptions,
	...rest
}: AsyncSelectProps<CustomSelectAsyncOption, IsMulti, Group>) => {
	return (
		<AsyncSelect
			{...rest}
			defaultOptions
			focusBorderColor="GreenPrimary.600"
			colorScheme="green"
			useBasicStyles
			selectedOptionStyle="check"
			loadOptions={loadOptions}
			chakraStyles={{
				container: (provided) => ({
					...provided,
					w: 'full',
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
			}}
		/>
	);
};
