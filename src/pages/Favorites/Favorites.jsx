import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import Filter from '../../components/Filter/Filter';
import NanniesList from '../../components/NanniesList/NanniesList';
import Loader from '../../components/Loader/Loader';
import {
  DEFAULT_FILTER,
  PAGE_SIZE,
  getFilterByValue,
} from '../../constants/filters';
import { useFavorites } from '../../context/FavoritesContext';
import { fetchNannyById } from '../../firebase/nannies';
import { applyFilter } from '../../utils/applyFilter';
import css from '../Nannies/Nannies.module.css';

const Favorites = () => {
  const { favoriteIds } = useFavorites();
  const [nannies, setNannies] = useState({});
  const [filterValue, setFilterValue] = useState(DEFAULT_FILTER.value);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isLoading, setIsLoading] = useState(true);

  const idsKey = useMemo(
    () => [...favoriteIds].sort().join(','),
    [favoriteIds],
  );

  useEffect(() => {
    let cancelled = false;
    const ids = idsKey ? idsKey.split(',') : [];

    Promise.all(ids.map(fetchNannyById))
      .then((list) => {
        if (cancelled) return;
        setNannies(
          Object.fromEntries(
            list.filter(Boolean).map((item) => [item.id, item]),
          ),
        );
      })
      .catch(() => {
        if (!cancelled)
          toast.error('Could not load favorites. Please try again');
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [idsKey]);

  const filtered = useMemo(() => {
    const current = [...favoriteIds].map((id) => nannies[id]).filter(Boolean);
    return applyFilter(current, getFilterByValue(filterValue));
  }, [favoriteIds, nannies, filterValue]);

  const visible = filtered.slice(0, visibleCount);

  const handleFilterChange = (value) => {
    setFilterValue(value);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section className={css.section}>
      <div className="container">
        <Filter value={filterValue} onChange={handleFilterChange} />
        <div className={css.list}>
          <NanniesList items={visible} />
          {isLoading && <Loader />}
          {!isLoading && filtered.length === 0 && (
            <p className={css.empty}>You have no favorite nannies yet</p>
          )}
          {!isLoading && visibleCount < filtered.length && (
            <button
              type="button"
              className={css.loadMore}
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            >
              Load more
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Favorites;
