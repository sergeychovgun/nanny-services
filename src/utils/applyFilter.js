import { PRICE_LIMIT } from '../constants/filters';

export const applyFilter = (items, filter) => {
  let result = [...items];

  if (filter.range === 'upTo') {
    result = result.filter((item) => item.price_per_hour <= PRICE_LIMIT);
  }
  if (filter.range === 'over') {
    result = result.filter((item) => item.price_per_hour > PRICE_LIMIT);
  }

  if (filter.field === 'key') return result;

  const direction = filter.direction === 'desc' ? -1 : 1;

  return result.sort((a, b) => {
    const first = a[filter.field];
    const second = b[filter.field];
    if (typeof first === 'string') {
      return first.localeCompare(second) * direction;
    }
    return (first - second) * direction;
  });
};
