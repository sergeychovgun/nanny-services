export const PAGE_SIZE = 3;
export const PRICE_LIMIT = 17;

export const FILTERS = [
  { value: 'name-asc', label: 'A to Z', field: 'name', direction: 'asc' },
  { value: 'name-desc', label: 'Z to A', field: 'name', direction: 'desc' },
  {
    value: 'price-low',
    label: `Less than ${PRICE_LIMIT}$`,
    field: 'price_per_hour',
    direction: 'asc',
    range: 'upTo',
  },
  {
    value: 'price-high',
    label: `Greater than ${PRICE_LIMIT}$`,
    field: 'price_per_hour',
    direction: 'asc',
    range: 'over',
  },
  {
    value: 'rating-high',
    label: 'Popular',
    field: 'rating',
    direction: 'desc',
  },
  {
    value: 'rating-low',
    label: 'Not popular',
    field: 'rating',
    direction: 'asc',
  },
  { value: 'all', label: 'Show all', field: 'key', direction: 'asc' },
];

export const DEFAULT_FILTER = FILTERS[0];

export const getFilterByValue = (value) =>
  FILTERS.find((filter) => filter.value === value) || DEFAULT_FILTER;
