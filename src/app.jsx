import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';
import MinimalLayout from "./components/MinimalLayout";
import SiteSkeleton from "./components/SiteSkeleton";
import { ThemeProvider } from "./context/ThemeContext";
import MinimalHome from "./pages/MinimalHome";

const MinimalProject = lazy(() => import("./pages/MinimalProject"));
const Epoxy = lazy(() => import('./pages/Epoxy'));
const Boost = lazy(() => import('./pages/Boost'));
const NotFound = lazy(() => import('./pages/NotFound'));

function TokenRoute() {
  const params = useParams();
  const token = params.token;
  const storedToken = sessionStorage.getItem('epoxyAccessToken');
  const isValidToken = token && token.length > 20 && token === storedToken;
  if (isValidToken) return <Epoxy adminAccess={true} />;
  return <NotFound />;
}

function AppContent() {
  return (
    <MinimalLayout>
      <Suspense fallback={<SiteSkeleton />}>
        <Routes>
          <Route path="/" element={<MinimalHome />} />
          <Route path="/project/:id" element={<MinimalProject />} />
          {/* Hidden Easter eggs — no nav, not in sitemap */}
          <Route path="/epoxy" element={<Epoxy adminAccess={true} />} />
          <Route path="/boost" element={<Boost />} />
          <Route path="/:token" element={<TokenRoute />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </MinimalLayout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
