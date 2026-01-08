type SortDirection = 'asc' | 'desc';

export interface SortConfig<T> {
	key: keyof T;
	direction: SortDirection;
}

export function filterAndSort<T>(
	data: T[],
	searchTerm: string,
	filterProperty: (keyof T)[],
	sortConfig?: SortConfig<T>
): T[] {
	let filteredData = data;

	if (searchTerm) {
		const searchTermLower = searchTerm.toLowerCase();

		filteredData = data?.filter((item) => {
			return filterProperty?.some((index) =>
				item[index]?.toString().toLowerCase().includes(searchTermLower)
			);
		});
	}

	// Sort data
	if (sortConfig) {
		filteredData.sort((a, b) => {
			const aValue = a[sortConfig.key];
			const bValue = b[sortConfig.key];

			if (aValue < bValue) {
				return sortConfig.direction === 'asc' ? -1 : 1;
			} else if (aValue > bValue) {
				return sortConfig.direction === 'asc' ? 1 : -1;
			} else {
				return 0;
			}
		});
	}

	return filteredData;
}
