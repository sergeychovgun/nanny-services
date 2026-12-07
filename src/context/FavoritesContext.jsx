import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';
import {
  addFavorite,
  removeFavorite,
  subscribeToFavorites,
} from '../firebase/favorites';

const FavoritesContext = createContext(null);

const EMPTY_SET = new Set();

export const FavoritesProvider = ({ children }) => {
  const { user } = useAuth();
  const uid = user?.uid;
  const [loaded, setLoaded] = useState({ uid: null, ids: EMPTY_SET });

  useEffect(() => {
    if (!uid) return undefined;
    return subscribeToFavorites(uid, (ids) => setLoaded({ uid, ids }));
  }, [uid]);

  const favoriteIds = uid && loaded.uid === uid ? loaded.ids : EMPTY_SET;

  const toggleFavorite = useCallback(
    async (nannyId) => {
      if (!uid) {
        toast.error('This feature is available only for authorized users');
        return;
      }
      try {
        if (favoriteIds.has(nannyId)) {
          await removeFavorite(uid, nannyId);
        } else {
          await addFavorite(uid, nannyId);
        }
      } catch {
        toast.error('Could not update favorites. Please try again');
      }
    },
    [uid, favoriteIds],
  );

  const value = useMemo(
    () => ({ favoriteIds, toggleFavorite }),
    [favoriteIds, toggleFavorite],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
