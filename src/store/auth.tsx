import { atom } from 'jotai';

import { InitialUser } from '@/types/auth/userInfo';

const currentUserAtom = atom<InitialUser | null>(null);
currentUserAtom.debugLabel = 'currentUserAtom';

const emailUserForget = atom<string | null>(null);
emailUserForget.debugLabel = 'emailUserForget';

const accessTokenClient = atom<string | string[] | null>(null);
accessTokenClient.debugLabel = 'accessTokenClient';

const moduleAccessUser = atom<string | string[] | null>(null);
moduleAccessUser.debugLabel = 'moduleAccessUser';

export {
	accessTokenClient,
	currentUserAtom,
	emailUserForget,
	moduleAccessUser,
};
