import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

import { LinkSidebars } from '../types/userManagement';

const desktopModeAtom = atom(false);
desktopModeAtom.debugLabel = 'desktopModeAtom';

const sidebarAtom = atomWithStorage('sidebar', true);
sidebarAtom.debugLabel = 'sidebarAtom';

const sidebarLink = atomWithStorage<LinkSidebars[] | null>('link_jotai', null);
sidebarLink.debugLabel = 'sidebarLink';

export { desktopModeAtom, sidebarAtom, sidebarLink };
