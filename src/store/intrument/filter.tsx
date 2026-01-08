import { atom } from 'jotai';

export const searchAtom = atom<string | null>(null);
searchAtom.debugLabel = 'searchAtom';

export interface FilterValue {
	jenisInstrument: string[];
	status: string[];
	aToz: string;
}

export const filterInstrument = atom<FilterValue | object | null>(null);
filterInstrument.debugLabel = 'filterInstrument';
