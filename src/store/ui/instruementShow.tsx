import { atom } from 'jotai';

export const tokenModalShow = atom<boolean>(false);
tokenModalShow.debugLabel = 'tokenModalShow';

export const instrumentShow = atom<boolean | null>(true);
instrumentShow.debugLabel = 'InstrumentShow';

export const dataInstrumentShow = atom<object[] | null>(null);
dataInstrumentShow.debugLabel = 'DataInstrumentShow';

export const sidebarDropDown = atom<boolean | null>(null);
