import { atom } from 'jotai';

import { Biodata } from '@/types/biodata';

const quickRefreshBio = atom<boolean>(false);

const biodataUser = atom<Biodata | null>(null);
biodataUser.debugLabel = 'biodataUser';

const biodataSelected = atom<Biodata | null>(null);
biodataSelected.debugLabel = 'biodataSelected';

const isUserPns = atom<string | number | undefined>('');
isUserPns.debugLabel = 'isUserPns';

const hideInputPNS = atom<boolean>(true);

export {
	biodataSelected,
	biodataUser,
	hideInputPNS,
	isUserPns,
	quickRefreshBio,
};
