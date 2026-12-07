import { useCallback, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Modal from '../Modal/Modal';
import AuthForm from '../AuthForm/AuthForm';
import { UserIcon } from '../Icons/Icons';
import css from './Header.module.css';

const NavItem = ({ to, end, children }) => (
  <NavLink
    to={to}
    end={end}
    className={({ isActive }) => `${css.link} ${isActive ? css.active : ''}`}
  >
    {children}
  </NavLink>
);

const Header = () => {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [modalMode, setModalMode] = useState(null);

  const closeModal = useCallback(() => setModalMode(null), []);
  const isHome = pathname === '/';

  return (
    <header className={`${css.header} ${isHome ? css.home : ''}`}>
      <div className={css.inner}>
        <Link to="/" className={css.logo}>
          Nanny.Services
        </Link>
        <nav className={css.nav} aria-label="Main">
          <NavItem to="/" end>
            Home
          </NavItem>
          <NavItem to="/nannies">Nannies</NavItem>
          {user && <NavItem to="/favorites">Favorites</NavItem>}
        </nav>
        <div className={css.actions}>
          {user ? (
            <>
              <div className={css.user}>
                <span className={css.userIcon}>
                  <UserIcon />
                </span>
                <span className={css.userName}>{user.name || user.email}</span>
              </div>
              <button type="button" className={css.outline} onClick={logout}>
                Log out
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={css.outline}
                onClick={() => setModalMode('login')}
              >
                Log In
              </button>
              <button
                type="button"
                className={css.register}
                onClick={() => setModalMode('register')}
              >
                Registration
              </button>
            </>
          )}
        </div>
      </div>
      {modalMode && (
        <Modal
          onClose={closeModal}
          title={modalMode === 'login' ? 'Log In' : 'Registration'}
        >
          <AuthForm mode={modalMode} onSuccess={closeModal} />
        </Modal>
      )}
    </header>
  );
};

export default Header;
