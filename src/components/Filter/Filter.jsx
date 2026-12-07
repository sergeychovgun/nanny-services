import { useEffect, useRef, useState } from 'react';
import { FILTERS, getFilterByValue } from '../../constants/filters';
import { ChevronDownIcon } from '../Icons/Icons';
import css from './Filter.module.css';

const Filter = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);
  const current = getFilterByValue(value);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setIsOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (nextValue) => {
    setIsOpen(false);
    if (nextValue !== value) onChange(nextValue);
  };

  return (
    <div className={css.wrapper} ref={rootRef}>
      <span className={css.label} id="filters-label">
        Filters
      </span>
      <button
        type="button"
        className={css.trigger}
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby="filters-label filters-value"
      >
        <span id="filters-value">{current.label}</span>
        <span className={`${css.chevron} ${isOpen ? css.open : ''}`}>
          <ChevronDownIcon />
        </span>
      </button>
      {isOpen && (
        <ul className={css.list} role="listbox" aria-labelledby="filters-label">
          {FILTERS.map((filter) => {
            const isSelected = filter.value === current.value;
            return (
              <li key={filter.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  className={`${css.option} ${isSelected ? css.selected : ''}`}
                  onClick={() => handleSelect(filter.value)}
                >
                  {filter.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default Filter;
