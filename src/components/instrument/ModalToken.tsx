import {
	Alert,
	AlertDescription,
	AlertIcon,
	AlertTitle,
	Box,
	Button,
	FormControl,
	FormLabel,
	Icon,
	Input,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalFooter,
	ModalHeader,
	ModalOverlay,
	Select,
} from '@chakra-ui/react';
import React from 'react';
import { IoAdd } from 'react-icons/io5';

import useGetCoreInstrument from '@/hooks/newModel/useGetCoreInstrument';

import { TypeRole } from '@/components/instrument/TableUserManagement';

import { OptionType } from '@/pages/token';

interface PropsModalToken {
	addToken: boolean;
	showInfo: boolean;
	kodeForm: string;
	isInjectToken?: boolean;
	isInjectRole?: boolean;
	idUser?: string;
	setAddToken: (value: boolean) => void;
	setShowInfo: (value: boolean) => void;
	setKodeForm: (value: string) => void;
	handleAddToken: () => void;
}

/**
 * @ModalTokenKomponen
 *
 * @param {*} {
 * 	addToken,
 * 	showInfo,
 * 	setAddToken,
 * 	setShowInfo,
 * 	kodeForm,
 * 	setKodeForm,
 * 	handleAddToken,
 * 	isInjectToken,
 * 	idUser,
 * }
 * @return {*}
 */

const ModalToken: React.FC<PropsModalToken> = ({
	addToken,
	showInfo,
	setAddToken,
	setShowInfo,
	kodeForm,
	setKodeForm,
	handleAddToken,
	isInjectToken,
	idUser,
	isInjectRole,
}) => {
	const placeHolderText = isInjectRole
		? 'Pilih salah satu role'
		: 'Pilih salah satu instrument';

	const { data: listInstrumentData } = useGetCoreInstrument();

	return (
		<Modal
			closeOnOverlayClick={false}
			colorScheme="white"
			size={['sm', 'md', 'md', 'lg']}
			isOpen={addToken}
			onClose={() => setAddToken(false)}
			motionPreset="slideInBottom"
		>
			<ModalOverlay />
			<ModalContent>
				<ModalHeader>
					{isInjectToken
						? 'Tambah token untuk user'
						: // eslint-disable-next-line unicorn/no-nested-ternary
						isInjectRole
						? 'Ubah role untuk user'
						: 'Tambah instrumen dengan Token'}
				</ModalHeader>
				<ModalCloseButton />
				<ModalBody pb={6}>
					<FormControl>
						{(isInjectToken || isInjectRole) && (
							<>
								<FormLabel>Id User</FormLabel>
								<Input
									isDisabled
									color="gray.700"
									_hover={{ borderColor: 'green.700' }}
									value={idUser ?? ''}
								/>
							</>
						)}

						{isInjectRole ? (
							<>
								<FormLabel>Tipe Role</FormLabel>
								<Select
									placeholder={placeHolderText}
									value={kodeForm}
									onChange={(item) => setKodeForm(item.target.value)}
								>
									<>
										{TypeRole?.map((item: OptionType) => (
											<option key={item.value} value={item.value}>
												{`[${item.value}]`} {item.label}
											</option>
										))}
									</>
								</Select>
							</>
						) : (
							<>
								<FormLabel display="flex" w="full" gap={3} alignItems="center">
									Masukan Token
									<Alert
										size="sm"
										status="info"
										bg="transparent"
										w="20"
										h="5"
										m="0"
										p="0"
										onClick={() => setShowInfo(!showInfo)}
									>
										<AlertIcon fontSize="sm" w="4" h="4" />
									</Alert>
								</FormLabel>
								{showInfo && (
									<Box minW="full" bg="blue.300" mb={5}>
										<Alert fontSize="sm">
											<AlertIcon />
											<Box>
												<AlertTitle>Instrumen & Token</AlertTitle>
												<AlertDescription>
													Instrumen yang dipilih akan dibuatkan akses token,
													sehingga hanya dapat diakses oleh madrasah yang
													memiliki token ini saja
												</AlertDescription>
											</Box>
										</Alert>
									</Box>
								)}
								<Select
									placeholder={placeHolderText}
									value={kodeForm}
									onChange={(item) => setKodeForm(item.target.value)}
								>
									<>
										{listInstrumentData?.map((item) => (
											<option key={item.id} value={item.kode_kuisioner}>
												{`[${item.kode_kuisioner}]`} {item.name_kuisioner}
											</option>
										))}
									</>
								</Select>
							</>
						)}
					</FormControl>
				</ModalBody>

				<ModalFooter
					display="flex"
					flexDir="row"
					justifyContent="right"
					gap={5}
				>
					<Button size="sm" fontSize="sm" onClick={() => setAddToken(false)}>
						Cancel
					</Button>
					<Button
						size="sm"
						fontSize="sm"
						colorScheme="green"
						color="white"
						type="submit"
						leftIcon={<Icon as={IoAdd} color="white" />}
						onClick={handleAddToken}
					>
						{isInjectToken
							? 'Inject Token'
							: // eslint-disable-next-line unicorn/no-nested-ternary
							isInjectRole
							? 'Inject Role'
							: 'Generate Token'}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	);
};

export default ModalToken;
