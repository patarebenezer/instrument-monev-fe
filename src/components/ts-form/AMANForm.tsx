import { Box, Button, Divider, Flex, SimpleGrid, Text } from '@chakra-ui/react';
import { createTsForm } from '@ts-react/form';
import { useRouter } from 'next/router';
import { ReactNode } from 'react';
import { z } from 'zod';

import CheckboxInput from '@/components/ts-form/checkbox/CheckboxInput';
import ExcelInput from '@/components/ts-form/Image/ExcelInput';
import FileInput from '@/components/ts-form/Image/FileInput';
import ImageInput from '@/components/ts-form/Image/ImageInput';
import NumberField from '@/components/ts-form/Number/NumberField';
import PhoneField from '@/components/ts-form/Number/PhoneFiled';
import SelectField from '@/components/ts-form/Select/Select';
import SelectFieldDistrict from '@/components/ts-form/Select/SelectDistrict';
import SelectFieldRegency from '@/components/ts-form/Select/SelectFieldRegency';
import SelectFieldVillage from '@/components/ts-form/Select/SelectFieldVillage';
import SelectObjectInput from '@/components/ts-form/Select/SelectObjectInput';
import SelectFieldProvinsi from '@/components/ts-form/Select/SelectProvinsi';
import NormalTextFieldHidden from '@/components/ts-form/Text/NormalTextFieldHidden';
import TextField from '@/components/ts-form/Text/TextField';

import {
	ExcelFileSchema,
	ImageFileSchema,
	PdfFileSchema,
	RequiredListType,
	TokenSchema,
} from '@/zodSchemas/loginFormSchema';
import {
	AdministrasiSchema,
	AdministrasiSchemaDistrict,
	AdministrasiSchemaRegency,
	AdministrasiSchemaVillage,
	PhoneNumberSchema,
} from '@/zodSchemas/profileInfoSchema';

// create the mapping
const mapping = [
	[z.string(), TextField] as const,
	[z.boolean(), CheckboxInput] as const,
	[z.number(), NumberField] as const,
	[PhoneNumberSchema, PhoneField] as const,
	[TokenSchema, NormalTextFieldHidden] as const,
	[z.object({ label: z.string(), value: z.string() }), SelectField] as const,
	[RequiredListType, SelectObjectInput] as const,
	[AdministrasiSchema, SelectFieldProvinsi] as const,
	[AdministrasiSchemaRegency, SelectFieldRegency] as const,
	[AdministrasiSchemaDistrict, SelectFieldDistrict] as const,
	[AdministrasiSchemaVillage, SelectFieldVillage] as const,
	[ImageFileSchema, ImageInput] as const,
	[ExcelFileSchema, ExcelInput] as const,
	[PdfFileSchema, FileInput] as const,
] as const; // 👈 `as const` is necessary

const FormContainer = ({
	onSubmit,
	children,
	loading,
	isLoginForm,
	isRegisterForm,
	isForgotPassword,
}: {
	onSubmit: () => void;
	children: ReactNode;
	loading?: boolean;
	isDisable?: boolean;
	isLoginForm?: boolean;
	isRegisterForm?: boolean;
	isForgotPassword?: boolean;
}) => {
	const router = useRouter();

	return (
		<Flex flexDir="column" minW="full" as="form" onSubmit={onSubmit}>
			<SimpleGrid columns={1} alignItems="center" gap={2}>
				{children}
			</SimpleGrid>
			<Box pt={6} width="full">
				{isLoginForm === true ? (
					<>
						<Button
							width="100%"
							colorScheme="green"
							type="submit"
							isLoading={loading}
						>
							Masuk
						</Button>
						<Flex w="full" h={20} alignItems="center" justifyContent="center">
							<Divider w={120} />
							<Text px={5}>Atau</Text>
							<Divider w={120} />
						</Flex>
						<Button
							width="100%"
							bg="white"
							border="1px solid green"
							type="button"
							color="green"
							onClick={() => {
								router.push('/register');
							}}
						>
							Buat Akun
						</Button>
					</>
				) : (
					<>
						{isRegisterForm === true ? (
							<>
								<Button
									width="100%"
									colorScheme="green"
									type="submit"
									isLoading={loading}
								>
									Register
								</Button>
								<Flex
									w="full"
									h={20}
									alignItems="center"
									justifyContent="center"
								>
									<Divider w={120} />
									<Text px={5}>Atau</Text>
									<Divider w={120} />
								</Flex>
								<Button
									width="100%"
									bg="white"
									border="1px solid green"
									type="button"
									color="green"
									onClick={() => {
										router.push('/login');
									}}
								>
									Sudah Punya Akun
								</Button>
							</>
						) : (
							<>
								<Flex justifyContent="flex-end">
									<Button
										width="40%"
										bg={isForgotPassword ? 'green.400' : 'BlackPrimary.400'}
										color="white"
										_hover={{ bg: isForgotPassword ? 'green.300' : 'gray.800' }}
										type="submit"
										onClick={onSubmit}
										isLoading={loading}
									>
										{isForgotPassword ? 'Ganti Password' : 'Simpan'}
									</Button>
								</Flex>
							</>
						)}
					</>
				)}
			</Box>
		</Flex>
	);
};

const AMANForm = createTsForm(mapping, {
	FormComponent: FormContainer,
});

export default AMANForm;
