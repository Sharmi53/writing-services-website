import { useState, useEffect, useCallback } from 'react';
import { WebsiteProvider } from './context/WebsiteContext';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';

function getInitialView() {
  return window.location.pathname.startsWith('/admin') ? 'admin' : 'home';
}

function AppContent() {
  const [view, setView] = useState(getInitialView);

  useEffect(() => {
    const onPopState = () => {
      setView(getInitialView());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((target) => {
    const targetPath = target === 'admin' ? '/admin' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setView(target);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (view === 'admin') {
    return <AdminDashboard onBackToSite={() => navigateTo('home')} />;
  }

  return <Home onOpenAdmin={() => navigateTo('admin')} />;
}

export default function App() {
  return (
    <WebsiteProvider>
      <AppContent />
    </WebsiteProvider>
  );
}

