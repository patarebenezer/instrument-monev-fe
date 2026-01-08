export interface BaseFieldProps {
	label: string;
	placeholder?: string;
	isHalf?: boolean;
	isRequired?: boolean;
	isDisabled?: boolean;
	isArea?: boolean;
	isDate?: boolean;
	isValidator?: boolean;
	defaultValue?: string | object;
	isPns?: string | boolean | number;
	isValidWa?: boolean;
	isResetPassword?: boolean;
	isShort?: boolean;
	isMostShort?: boolean;
	isProvinsi?: boolean;
	isRegency?: boolean;
	isDistrict?: boolean;
	isVillage?: boolean;
	isNotPns?: boolean;
	isPasswordField?: boolean;
	isHidden?: boolean;
	isFullWidth?: boolean;
}
