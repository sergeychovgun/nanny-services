import NannyCard from '../NannyCard/NannyCard';
import css from './NanniesList.module.css';

const NanniesList = ({ items }) => (
  <ul className={css.list}>
    {items.map((nanny) => (
      <li key={nanny.id}>
        <NannyCard nanny={nanny} />
      </li>
    ))}
  </ul>
);

export default NanniesList;
