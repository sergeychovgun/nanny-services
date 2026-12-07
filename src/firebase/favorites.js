import { onValue, ref, remove, set } from 'firebase/database';
import { db } from './config';

const favoritesRef = (uid) => ref(db, `users/${uid}/favorites`);
const favoriteRef = (uid, nannyId) =>
  ref(db, `users/${uid}/favorites/${nannyId}`);

export const subscribeToFavorites = (uid, callback) =>
  onValue(favoritesRef(uid), (snapshot) => {
    callback(new Set(Object.keys(snapshot.val() || {})));
  });

export const addFavorite = (uid, nannyId) =>
  set(favoriteRef(uid, nannyId), true);

export const removeFavorite = (uid, nannyId) =>
  remove(favoriteRef(uid, nannyId));
