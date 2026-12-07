import { useEffect, useRef, useState } from 'react';
import { ClockIcon } from '../Icons/Icons';
import css from './TimePicker.module.css';

const SLOTS = Array.from({ length: 24 }, (_, index) => {
  const hours = String(8 + Math.floor(index / 2)).padStart(2, '0');
  return `${hours}:${index % 2 ? '30' : '00'}`;
});

const TimePicker = ({ value, onChange, error }) => {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setIsOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [isOpen]);

  const handleSelect = (slot) => {
    onChange(slot);
    setIsOpen(false);
  };

  return (
    <div className={css.root} ref={rootRef}>
      <button
        type="button"
        className={`${css.trigger} ${error ? css.invalid : ''}`}
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={value ? `Meeting time ${value}` : 'Meeting time'}
      >
        {value || '00:00'}
        <ClockIcon />
      </button>
      {error && (
        <span className={css.error} role="alert">
          {error.message}
        </span>
      )}
      {isOpen && (
        <div className={css.popup}>
          <p className={css.title}>Meeting time</p>
          <ul className={css.list} role="listbox" aria-label="Meeting time">
            {SLOTS.map((slot) => {
              const [hours, minutes] = slot.split(':');
              const isSelected = slot === value;
              return (
                <li key={slot} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    className={`${css.slot} ${isSelected ? css.selected : ''}`}
                    onClick={() => handleSelect(slot)}
                  >
                    <span>{hours}</span>
                    <span>:</span>
                    <span>{minutes}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TimePicker;
