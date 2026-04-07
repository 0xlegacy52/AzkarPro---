import { BrowserRouter, Routes, Route } from 'react-router-dom';
import useStore from './store/useStore';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import AzkarPage from './pages/AzkarPage';
import TasbihPage from './pages/TasbihPage';
import NamesPage from './pages/NamesPage';
import StatsPage from './pages/StatsPage';
import SettingsPage from './pages/SettingsPage';
import OccasionsPage from './pages/OccasionsPage';
import OccasionDetailPage from './pages/OccasionDetailPage';
import DuasPage from './pages/DuasPage';
import FavoritesPage from './pages/FavoritesPage';

function App() {
  const darkMode = useStore((s) => s.darkMode);
  const fontSize = useStore((s) => s.fontSize);

  return (
    <div className={`${darkMode ? 'dark' : ''} font-${fontSize}`}>
      <BrowserRouter>
        <div className="app-container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/azkar/:category" element={<AzkarPage />} />
            <Route path="/tasbih" element={<TasbihPage />} />
            <Route path="/names" element={<NamesPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/occasions" element={<OccasionsPage />} />
            <Route path="/occasions/:key" element={<OccasionDetailPage />} />
            <Route path="/duas" element={<DuasPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>
          <BottomNav />
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
