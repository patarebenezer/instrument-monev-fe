import { atom } from 'jotai';

import { District, Province, Regency, Village } from '@/types/regency';

const provinsiUser = atom<Province | null>(null);
provinsiUser.debugLabel = 'provinsiUser';

const kabupatenUser = atom<Regency | null>(null);
kabupatenUser.debugLabel = 'kabupatenUser';

const kecamatanUser = atom<District | null>(null);
kecamatanUser.debugLabel = 'kecamatanUser';

const kelurahanUser = atom<Village | null>(null);
kelurahanUser.debugLabel = 'kelurahanUser';

const provinsiInstitution = atom<Province | null>(null);
provinsiInstitution.debugLabel = 'provinsiInstitution';

const kabupatenInstitute = atom<Regency | null>(null);
kabupatenInstitute.debugLabel = 'kabupatenInstitute';

const kecamatanInstitute = atom<District | null>(null);
kecamatanInstitute.debugLabel = 'kecamatanInstitute';

interface ListOptionAddressProvince {
	label: string;
	value: string;
	objectId?: string;
}
interface ListOptionAddressRegency {
	label: string;
	value: string;
	objectId?: string;
}
interface ListOptionAddress {
	label: string;
	value: string;
	objectId?: string;
	provinsiData?: Province;
	regency?: Regency;
	district?: District;
	village?: Village;
}
interface ListOptionAddress {
	label: string;
	value: string;
	objectId?: string;
	provinsiData?: Province;
	regency?: Regency;
	district?: District;
	village?: Village;
}

const listProvinsi = atom<ListOptionAddressProvince[] | null>([]);
listProvinsi.debugLabel = 'listProvinsi';

const listKabupaten = atom<ListOptionAddressRegency[] | null>([]);
listKabupaten.debugLabel = 'listKabupaten';

const listKecamatan = atom<ListOptionAddress[] | null>([]);
listKecamatan.debugLabel = 'listKecamatan';

const listKelurahan = atom<ListOptionAddress[] | null>([]);
listKelurahan.debugLabel = 'listKelurahan';

export {
	kabupatenInstitute,
	kabupatenUser,
	kecamatanInstitute,
	kecamatanUser,
	kelurahanUser,
	listKabupaten,
	listKecamatan,
	listKelurahan,
	listProvinsi,
	provinsiInstitution,
	provinsiUser,
};
export type {
	ListOptionAddress,
	ListOptionAddressProvince,
	ListOptionAddressRegency,
};
