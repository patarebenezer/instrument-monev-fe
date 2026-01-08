import { atom } from 'jotai';
import { ReactNode } from 'react';

import { ReferenceQuestionType } from '@/types/instrument';

export const tokenForm = atom<string>('');
tokenForm.debugLabel = 'tokenForm';

export const coreListInstrument = atom<{ label: string; value: string }[]>([]);
coreListInstrument.debugLabel = 'coreListInstrument';

export const formTypeInstrument = atom<{ form_type: string }[]>([]);
formTypeInstrument.debugLabel = 'formTypeInstrument';
export const formListLembagaAtom = atom<{ lembaga: string }[]>([]);
formListLembagaAtom.debugLabel = 'formListLembaga';
export const formlistFormKodeLembagaAtom = atom<
	{ form_kode_lembaga: string }[]
>([]);
formlistFormKodeLembagaAtom.debugLabel = 'formlistFormKodeLembaga';

export const selectedCheckbox = atom<boolean>(false);
selectedCheckbox.debugLabel = 'selectedCheckbox';

export const fileDataAtom = atom<string | object | File | Blob>('');
fileDataAtom.debugLabel = 'fileDataAtom';

export const excelDataAtom = atom<string | object | File | Blob>('');
excelDataAtom.debugLabel = 'excelDataAtom';

export const optionReferenceFile = atom<{ label: string; value: string }[]>([]);
export const optionNumberFile = atom<{ label: string; value: number }[]>([]);

export const referenceQuestion = atom<ReferenceQuestionType[]>([]);

export const totalSubmition = atom<{ kode: string; total: number }[] | null>(
	null
);

export const loadingReferenceFile = atom<boolean>(false);

export const handleTitleModal = atom<string | null>(null);
export const handleBodyTextModal = atom<ReactNode | string | null>(null);
export const handleConfirmationModal = atom<boolean | null>(null);
export const handleEventConfirmModal = atom<
	'confirm' | 'edit' | 'delete' | 'edit' | 'publish' | 'to-draft' | null
>(null);

export const publishManageForm = atom<boolean>(false);
export const editManageForm = atom<boolean>(false);
export const deleteManageForm = atom<boolean>(false);
export const toDraftManageForm = atom<boolean>(false);
