import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header/Header';
import Loader from './components/Loader/Loader';
import PrivateRoute from './routes/PrivateRoute';

const HomePage = lazy(() => import('./pages/Home/Home'));
const NanniesPage = lazy(() => import('./pages/Nannies/Nannies'));
const FavoritesPage = lazy(() => import('./pages/Favorites/Favorites'));

const App = () => (
  <>
    <Header />
    <main>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/nannies" element={<NanniesPage />} />
          <Route
            path="/favorites"
            element={
              <PrivateRoute>
                <FavoritesPage />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </main>
    <Toaster position="top-center" />
  </>
);

export default App;
