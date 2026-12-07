import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/config';
import { loginUser, logoutUser, registerUser } from '../firebase/auth';

const AuthContext = createContext(null);

const mapUser = (firebaseUser) =>
  firebaseUser
    ? {
        uid: firebaseUser.uid,
        name: firebaseUser.displayName || '',
        email: firebaseUser.email,
      }
    : null;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(
    () =>
      onAuthStateChanged(auth, (firebaseUser) => {
        setUser(mapUser(firebaseUser));
        setIsLoading(false);
      }),
    [],
  );

  const register = useCallback(async (values) => {
    await registerUser(values);
    setUser(mapUser(auth.currentUser));
  }, []);

  const login = useCallback((values) => loginUser(values), []);
  const logout = useCallback(() => logoutUser(), []);

  const value = useMemo(
    () => ({ user, isLoading, register, login, logout }),
    [user, isLoading, register, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
