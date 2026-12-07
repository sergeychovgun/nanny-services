import { useCallback, useState } from 'react';
import { useFavorites } from '../../context/FavoritesContext';
import { getAge } from '../../utils/age';
import { HeartIcon, MapPinIcon, StarIcon } from '../Icons/Icons';
import Modal from '../Modal/Modal';
import AppointmentForm from '../AppointmentForm/AppointmentForm';
import css from './NannyCard.module.css';

const formatRating = (value) => {
  const number = Number(value);
  if (!Number.isFinite(number)) return value;
  return Number.isInteger(number) ? number.toFixed(1) : String(number);
};

const NannyCard = ({ nanny }) => {
  const { favoriteIds, toggleFavorite } = useFavorites();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const closeModal = useCallback(() => setIsModalOpen(false), []);

  const isFavorite = favoriteIds.has(nanny.id);
  const age = getAge(nanny.birthday);
  const characters = (nanny.characters || [])
    .map((item) => item.charAt(0).toUpperCase() + item.slice(1))
    .join(', ');
  const reviews = nanny.reviews || [];

  return (
    <article className={css.card}>
      <div className={css.avatar}>
        <img
          src={nanny.avatar_url}
          alt={nanny.name}
          width="96"
          height="96"
          loading="lazy"
        />
        <span className={css.online} aria-hidden="true" />
      </div>

      <div className={css.content}>
        <div className={css.top}>
          <div className={css.heading}>
            <p className={css.role}>Nanny</p>
            <h2 className={css.name}>{nanny.name}</h2>
          </div>
          <ul className={css.meta}>
            <li>
              <MapPinIcon />
              {nanny.location}
            </li>
            <li>
              <StarIcon />
              Rating: {formatRating(nanny.rating)}
            </li>
            <li>
              <span>
                Price / 1 hour:{' '}
                <span className={css.price}>{nanny.price_per_hour}$</span>
              </span>
            </li>
          </ul>
          <button
            type="button"
            className={`${css.heart} ${isFavorite ? css.heartActive : ''}`}
            onClick={() => toggleFavorite(nanny.id)}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite ? 'Remove from favorites' : 'Add to favorites'
            }
          >
            <HeartIcon filled={isFavorite} />
          </button>
        </div>

        <ul className={css.tags}>
          {age !== null && (
            <li>
              Age: <span className={css.age}>{age}</span>
            </li>
          )}
          <li>
            Experience: <span>{nanny.experience}</span>
          </li>
          <li>
            Kids Age: <span>{nanny.kids_age}</span>
          </li>
          <li>
            Characters: <span>{characters}</span>
          </li>
          <li>
            Education: <span>{nanny.education}</span>
          </li>
        </ul>

        <p className={css.about}>{nanny.about}</p>

        {!isExpanded && (
          <button
            type="button"
            className={css.more}
            onClick={() => setIsExpanded(true)}
          >
            Read more
          </button>
        )}

        {isExpanded && (
          <>
            {reviews.length > 0 && (
              <ul className={css.reviews}>
                {reviews.map((review, index) => (
                  <li key={`${review.reviewer}-${index}`}>
                    <div className={css.reviewHead}>
                      <span className={css.letter} aria-hidden="true">
                        {review.reviewer?.charAt(0)}
                      </span>
                      <div>
                        <p className={css.reviewer}>{review.reviewer}</p>
                        <p className={css.reviewRating}>
                          <StarIcon />
                          {formatRating(review.rating)}
                        </p>
                      </div>
                    </div>
                    <p className={css.comment}>{review.comment}</p>
                  </li>
                ))}
              </ul>
            )}
            <button
              type="button"
              className={css.appointment}
              onClick={() => setIsModalOpen(true)}
            >
              Make an appointment
            </button>
          </>
        )}
      </div>

      {isModalOpen && (
        <Modal onClose={closeModal} title="Make an appointment" maxWidth={600}>
          <AppointmentForm nanny={nanny} onSuccess={closeModal} />
        </Modal>
      )}
    </article>
  );
};

export default NannyCard;
