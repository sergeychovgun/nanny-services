import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Filter from '../../components/Filter/Filter';
import NanniesList from '../../components/NanniesList/NanniesList';
import Loader from '../../components/Loader/Loader';
import { DEFAULT_FILTER, getFilterByValue } from '../../constants/filters';
import { fetchNannies } from '../../firebase/nannies';
import css from './Nannies.module.css';

const Nannies = () => {
  const [filterValue, setFilterValue] = useState(DEFAULT_FILTER.value);
  const [items, setItems] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetchNannies({ filter: getFilterByValue(filterValue) })
      .then((result) => {
        if (cancelled) return;
        setItems(result.items);
        setCursor(result.cursor);
        setHasMore(result.hasMore);
      })
      .catch(() => {
        if (!cancelled) toast.error('Could not load nannies. Please try again');
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [filterValue]);

  const handleFilterChange = useCallback((value) => {
    setIsLoading(true);
    setItems([]);
    setFilterValue(value);
  }, []);

  const handleLoadMore = async () => {
    setIsLoading(true);
    try {
      const result = await fetchNannies({
        filter: getFilterByValue(filterValue),
        cursor,
      });
      setItems((prev) => [...prev, ...result.items]);
      setCursor(result.cursor);
      setHasMore(result.hasMore);
    } catch {
      toast.error('Could not load more nannies. Please try again');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className={css.section}>
      <div className="container">
        <Filter value={filterValue} onChange={handleFilterChange} />
        <div className={css.list}>
          <NanniesList items={items} />
          {isLoading && <Loader />}
          {!isLoading && items.length === 0 && (
            <p className={css.empty}>No nannies found</p>
          )}
          {!isLoading && hasMore && (
            <button
              type="button"
              className={css.loadMore}
              onClick={handleLoadMore}
            >
              Load more
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Nannies;
