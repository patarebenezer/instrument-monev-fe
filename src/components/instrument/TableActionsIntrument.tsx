import {
	Button,
	Divider,
	Icon,
	Menu,
	MenuButton,
	MenuList,
	VStack,
} from '@chakra-ui/react';
import { useRouter } from 'next/router';
import { AiOutlineDownCircle } from 'react-icons/ai';
import { MdDelete, MdOutlinePictureAsPdf } from 'react-icons/md';

import { InstrumentNewModel } from '@/store/intrument/newModelInstrument';

type Props = {
	data: InstrumentNewModel;
	handleDeleteSubmission: (data: InstrumentNewModel) => void;
};

/**
 * ## Table Action Instrument
 * @author Adi Nugraha
 * @abstract
 * for handle download and delete instrument
 *
 * @property
 * have props data is's self and function for deleting instrument
 *
 * @param {Props} { data, handleDeleteSubmission }
 * @return {*}
 */
const TableActionsIntrument = ({ data, handleDeleteSubmission }: Props) => {
	const router = useRouter();

	const { formId, _ } = router.query;

	return (
		<Menu>
			<MenuButton
				as={Button}
				rightIcon={<Icon as={AiOutlineDownCircle} />}
				size="sm"
				color="white"
				bgColor="black"
				_hover={{ bg: 'black', opacity: 1 }}
				_active={{ bgColor: 'gray.600' }}
				_focus={{ boxShadow: 'none' }}
			>
				Kelola Instrument
			</MenuButton>
			<MenuList p="4">
				<VStack gap="2">
					<Button
						colorScheme="green"
						w="100%"
						size="sm"
						leftIcon={<Icon as={MdOutlinePictureAsPdf} />}
						onClick={() =>
							(location.href =
								data.pdf_url ??
								`https://www.jotform.com/server.php?action=getSubmissionPDF&sid=${data.submission_id}&formID=${formId}`)
						}
					>
						Unduh PDF
					</Button>
					<Divider />
					<Button
						colorScheme="red"
						w="100%"
						size="sm"
						leftIcon={<Icon as={MdDelete} />}
						onClick={() => handleDeleteSubmission(data)}
					>
						Delete Instrument
					</Button>
				</VStack>
			</MenuList>
		</Menu>
	);
};

export default TableActionsIntrument;
