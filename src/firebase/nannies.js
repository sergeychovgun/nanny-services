import {
  endAt,
  endBefore,
  get,
  limitToFirst,
  limitToLast,
  orderByChild,
  orderByKey,
  query,
  ref,
  startAfter,
} from 'firebase/database';
import { PAGE_SIZE, PRICE_LIMIT } from '../constants/filters';
import { db } from './config';

const nanniesRef = ref(db, 'babysitters');

const toList = (snapshot) => {
  const list = [];
  snapshot.forEach((child) => {
    list.push({ id: child.key, ...child.val() });
  });
  return list;
};

const toCursor = (item, filter) =>
  item ? { key: item.id, value: item[filter.field] ?? null } : null;

const startAfterCursor = (filter, cursor) =>
  filter.field === 'key'
    ? startAfter(cursor.key)
    : startAfter(cursor.value, cursor.key);

const endBeforeCursor = (filter, cursor) =>
  filter.field === 'key'
    ? endBefore(cursor.key)
    : endBefore(cursor.value, cursor.key);

const buildConstraints = (filter, cursor, limit) => {
  const isDesc = filter.direction === 'desc';
  const constraints = [
    filter.field === 'key' ? orderByKey() : orderByChild(filter.field),
  ];

  let lower = filter.range === 'over' ? startAfter(PRICE_LIMIT) : null;
  let upper = filter.range === 'upTo' ? endAt(PRICE_LIMIT) : null;

  if (cursor) {
    if (isDesc) {
      upper = endBeforeCursor(filter, cursor);
    } else {
      lower = startAfterCursor(filter, cursor);
    }
  }

  if (lower) constraints.push(lower);
  if (upper) constraints.push(upper);
  constraints.push(isDesc ? limitToLast(limit) : limitToFirst(limit));

  return constraints;
};

export const fetchNannies = async ({ filter, cursor = null }) => {
  const snapshot = await get(
    query(nanniesRef, ...buildConstraints(filter, cursor, PAGE_SIZE + 1)),
  );

  const list = toList(snapshot);
  const ordered = filter.direction === 'desc' ? list.reverse() : list;
  const items = ordered.slice(0, PAGE_SIZE);

  return {
    items,
    hasMore: ordered.length > PAGE_SIZE,
    cursor: toCursor(items[items.length - 1], filter),
  };
};

export const fetchNannyById = async (id) => {
  const snapshot = await get(ref(db, `babysitters/${id}`));
  return snapshot.exists() ? { id, ...snapshot.val() } : null;
};
