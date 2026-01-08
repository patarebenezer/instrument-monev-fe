import { atom } from 'jotai';

const currentUserId = atom<string | null | undefined>(null);
currentUserId.debugLabel = 'currentUserId';

export { currentUserId };
