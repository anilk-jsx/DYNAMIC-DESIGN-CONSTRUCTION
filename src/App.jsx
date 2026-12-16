import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import DeliveryPage from './pages/DeliveryPage';
import EngineeringPage from './pages/EngineeringPage';
import HomePage from './pages/HomePage';
import LandscapePage from './pages/LandscapePage';
import ProjectsPage from './pages/ProjectsPage';
import ThemedBuildsPage from './pages/ThemedBuildsPage';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/engineering" element={<EngineeringPage />} />
          <Route path="/themed-builds" element={<ThemedBuildsPage />} />
          <Route path="/landscape" element={<LandscapePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/delivery" element={<DeliveryPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Legacy .html path support */}
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/about.html" element={<Navigate to="/about" replace />} />
          <Route path="/engineering.html" element={<Navigate to="/engineering" replace />} />
          <Route path="/themed-builds.html" element={<Navigate to="/themed-builds" replace />} />
          <Route path="/landscape.html" element={<Navigate to="/landscape" replace />} />
          <Route path="/gallery.html" element={<Navigate to="/projects" replace />} />
          <Route path="/delivery.html" element={<Navigate to="/delivery" replace />} />
          <Route path="/contact.html" element={<Navigate to="/contact" replace />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
