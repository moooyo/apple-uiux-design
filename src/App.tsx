import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { CommandSearch } from './components/CommandSearch';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const LibraryPage = lazy(() =>
  import('./pages/LibraryPage').then((m) => ({ default: m.LibraryPage }))
);
const ComponentStudioPage = lazy(() =>
  import('./pages/ComponentStudioPage').then((m) => ({ default: m.ComponentStudioPage }))
);
const SpecPage = lazy(() => import('./pages/SpecPage').then((m) => ({ default: m.SpecPage })));
const KitsPage = lazy(() => import('./pages/KitsPage').then((m) => ({ default: m.KitsPage })));
const LiquidGlassPage = lazy(() =>
  import('./pages/LiquidGlassPage').then((m) => ({ default: m.LiquidGlassPage }))
);
const SandboxAuditPage = lazy(() =>
  import('./pages/SandboxAuditPage').then((m) => ({ default: m.SandboxAuditPage }))
);
const SandboxManifestPage = lazy(() =>
  import('./pages/SandboxAuditPage').then((m) => ({ default: m.SandboxManifestPage }))
);

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const RouteFallback: React.FC = () => (
  <div className="min-h-screen w-full flex items-center justify-center bg-[var(--bg)]">
    <div className="h-6 w-6 rounded-full border-2 border-[var(--hairline-strong)] border-t-[var(--accent)] animate-spin" />
  </div>
);

export const App: React.FC = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppProvider>
        <ScrollToTop />
        <CommandSearch />
        <Suspense fallback={<RouteFallback />}>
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
        </Suspense>
      </AppProvider>
    </BrowserRouter>
  );
};

export default App;
