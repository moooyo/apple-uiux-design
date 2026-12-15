import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { CommandSearch } from './components/CommandSearch';
import { HomePage } from './pages/HomePage';
import { LibraryPage } from './pages/LibraryPage';
import { ComponentStudioPage } from './pages/ComponentStudioPage';
import { SpecPage } from './pages/SpecPage';
import { KitsPage } from './pages/KitsPage';
import { LiquidGlassPage } from './pages/LiquidGlassPage';
import { SandboxAuditPage, SandboxManifestPage } from './pages/SandboxAuditPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppProvider>
        <ScrollToTop />
        <CommandSearch />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/zh" element={<HomePage />} />
          <Route path="/zh/library" element={<LibraryPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/design/:slug" element={<ComponentStudioPage />} />
          <Route path="/zh/spec" element={<SpecPage />} />
          <Route path="/spec" element={<SpecPage />} />
          <Route path="/kits" element={<KitsPage />} />
          <Route path="/zh/kits" element={<KitsPage />} />
          <Route path="/liquid-glass" element={<LiquidGlassPage />} />
          <Route path="/zh/liquid-glass" element={<LiquidGlassPage />} />
          <Route path="/__sandbox-manifest" element={<SandboxManifestPage />} />
          <Route path="/__sandbox/:slug" element={<SandboxAuditPage />} />
          <Route path="*" element={<Navigate to="/zh/library" replace />} />
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
};

export default App;
