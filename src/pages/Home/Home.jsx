import { Link } from 'react-router-dom';
import { ArrowUpRightIcon, CheckIcon } from '../../components/Icons/Icons';
import css from './Home.module.css';

const heroImage = `${import.meta.env.BASE_URL}hero.jpg`;

const Home = () => (
  <section className={css.hero}>
    <div className={css.box}>
      <div className={css.content}>
        <h1 className={css.title}>Make Life Easier for the Family:</h1>
        <p className={css.slogan}>Find Babysitters Online for All Occasions</p>
        <Link to="/nannies" className={css.cta}>
          Get started
          <span className={css.arrow}>
            <ArrowUpRightIcon />
          </span>
        </Link>
      </div>
      <div
        className={css.photo}
        style={{ '--hero-image': `url(${heroImage})` }}
        role="img"
        aria-label="A child reading a picture book"
      >
        <div className={css.stats}>
          <span className={css.check}>
            <CheckIcon />
          </span>
          <p className={css.statsText}>
            Experienced nannies
            <span className={css.statsNumber}>15,000</span>
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default Home;
