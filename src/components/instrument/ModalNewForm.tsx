import {
	Button,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalFooter,
	ModalHeader,
	ModalOverlay,
} from '@chakra-ui/react';
import { useQueryClient } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';

import { useKonfirmasiPembuatanForm } from '@/hooks/newModel/useKonfirmasiPembuatanForm';
import { useKonfirmasiPublishForm } from '@/hooks/newModel/useKonfirmasiPublishForm';
import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';
import {
	handleBodyTextModal,
	handleConfirmationModal,
	handleEventConfirmModal,
	handleTitleModal,
} from '@/store/intrument/form';

interface PropsModal {
	isOpen: boolean;
	onClose: () => void;
	statusForm?: number;
	nameForm?: string;
	typeForm?: string;
	idForm?: string;
	refresh: () => void;
	idJotform?: string;
	idJotformTest?: string;
	lembagaName?: string;
	kodeLembaga?: string;
	kodeFormExisting?: string;
}

/**
 * ## Modal New Form
 * purpose:
 * - to handle validated change status
 * - to handle validated delete action
 *
 * @param {*} {
 * 	isOpen,
 * 	onClose,
 * 	statusForm,
 * 	idForm,
 * 	nameForm,
 * 	refresh,
 * }
 * @return {*}
 */

const ModalNewForm: React.FC<PropsModal> = ({
	isOpen,
	onClose,
	statusForm,
	idForm,
	nameForm,
	typeForm,
	idJotform,
	idJotformTest,
	lembagaName,
	kodeLembaga,
	kodeFormExisting,
	refresh,
}) => {
	const { errorToast, successToast } = useAppToast();
	const queryClient = useQueryClient();
	const router = useRouter();
	const [titleModal, setTitleModal] = useAtom(handleTitleModal);
	const [bodyModal, setBodyModal] = useAtom(handleBodyTextModal);
	const [isConfirm, setIsConfirm] = useAtom(handleConfirmationModal);
	const [isEventModal, setIsEventModal] = useAtom(handleEventConfirmModal);

	const { mutate: confirm } = useKonfirmasiPembuatanForm();
	const { mutate: confirmPublish } = useKonfirmasiPublishForm();

	const handleConfirmation = () => {
		confirm(
			{
				status: statusForm === 1 ? 'preview' : 'draft',
				step_status: statusForm === 1 ? 2 : 1,
				id: idForm ?? '',
			},
			{
				onSuccess: () => {
					onClose();
					refresh();
					queryClient.invalidateQueries(['list-data-dashboard']);
					setIsEventModal(null);
					setIsConfirm(null);
				},
			}
		);
	};

	const handleDeleteConfirmation = async () => {
		return await apiImonev
			.delete(`/api/v1/form-management/${idForm}`, {
				headers: {
					Authorization: 'Bearer ' + Cookies.get('monev-token')?.toString(),
				},
			})
			.then((result) => {
				refresh();
				successToast({
					description: 'Delete form ' + nameForm + ' success',
				});
				onClose();
				setIsEventModal(null);
				setIsConfirm(null);
				return result.data;
			})
			.catch(() => {
				setIsEventModal(null);
				setIsConfirm(null);
				errorToast({
					description: 'Delete form ' + nameForm + ' terjadi kesalahan',
				});
			});
	};

	const handleEditConfirmation = () => {
		if (!!statusForm && !!idForm) {
			onClose();
			setIsEventModal(null);
			setIsConfirm(null);
			return router.push({
				pathname: `/form/${idForm}`,
				query: {
					id: idForm,
					isEdit: true,
					statusForm: statusForm,
				},
			});
		}
	};

	const handlePublishForm = () => {
		if (statusForm) {
			confirmPublish(
				{
					status: 'publish',
					step_status: 5,
					id: idForm ?? '',
					name_form: nameForm ?? '',
					form_type: typeForm ?? '',
					id_form: idJotform ?? '',
					id_form_test: idJotformTest ?? '',
					lembaga: lembagaName ?? '',
					form_kode_lembaga: kodeLembaga ?? '',
					kode_form: kodeFormExisting ?? '',
				},
				{
					onSuccess: () => {
						onClose();
						setIsEventModal(null);
						setIsConfirm(null);
						refresh();
					},
				}
			);
		}
	};
	const handleBackToDraft = () => {
		if (statusForm) {
			confirm(
				{
					status: 'final',
					step_status: 3,
					id: idForm ?? '',
					isBackToDraft: true,
				},
				{
					onSuccess: () => {
						onClose();
						setIsEventModal(null);
						setIsConfirm(null);
						refresh();
					},
				}
			);
		}
	};

	useEffect(() => {
		const eventHandlers = {
			confirm: handleConfirmation,
			edit: handleEditConfirmation,
			delete: handleDeleteConfirmation,
			publish: handlePublishForm,
			'to-draft': handleBackToDraft,
		};

		if (isConfirm && isEventModal && eventHandlers[isEventModal]) {
			eventHandlers[isEventModal]();
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isEventModal, isConfirm]);

	return (
		<Modal
			blockScrollOnMount={false}
			isOpen={isOpen}
			onClose={() => {
				onClose();
				setIsConfirm(null);
				setTitleModal(null);
				setBodyModal(null);
			}}
		>
			<ModalOverlay />
			<ModalContent>
				<ModalHeader>{titleModal?.toString()}</ModalHeader>
				<ModalCloseButton />
				<ModalBody>
					{typeof bodyModal === 'string' ? bodyModal?.toString() : bodyModal}
				</ModalBody>

				<ModalFooter w="full">
					<Button
						minW="30%"
						colorScheme="green"
						variant="outline"
						mr={3}
						onClick={() => {
							onClose();
							setIsConfirm(null);
							setTitleModal(null);
							setBodyModal(null);
						}}
					>
						Tidak
					</Button>
					<Button
						minW="30%"
						colorScheme="green"
						onClick={() => {
							setIsConfirm(true);
							onClose();
						}}
					>
						Ya
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	);
};

export default ModalNewForm;
