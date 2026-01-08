import { atom } from 'jotai';

import { DataDashboard, UserTokenInstrument } from '@/types/dataDashboard';

export const dataDashboardAtom = atom<DataDashboard[] | null>(null);
dataDashboardAtom.debugLabel = 'dataDashboardAtom';

export const dataUserTokenAtom = atom<UserTokenInstrument[] | null>(null);
dataUserTokenAtom.debugLabel = 'dataUserTokenAtom';
