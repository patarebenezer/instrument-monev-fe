export interface Village {
	villageCode: string;
	name?: string;
	objectId?: string;
	value?: string;
}
export interface District {
	districtCode: string;
	name?: string;
	objectId?: string;
	value?: string;
}
export interface Regency {
	regencyCode: string;
	name?: string;
	province?: Province;
	objectId?: string;
	value?: string;
}

export interface Province {
	provinceCode: string;
	name?: string;
	objectId?: string;
	value?: string;
}
