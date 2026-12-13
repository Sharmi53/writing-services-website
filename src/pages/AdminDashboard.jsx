import { useState, useCallback } from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  FileSpreadsheet,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';
import AdminLogin from './AdminLogin';
import DashboardOverview from '../admin/DashboardOverview';
import ManageCategories from '../admin/ManageCategories';
import ManageServices from '../admin/ManageServices';
import WebsiteSettings from '../admin/WebsiteSettings';

const NAV_ITEMS = [
  { id: 'overview', label: 'Dashboard Overview', Icon: LayoutDashboard },
  { id: 'categories', label: 'Manage Categories', Icon: FolderKanban },
  { id: 'services', label: 'Manage Services', Icon: FileSpreadsheet },
  { id: 'settings', label: 'Website Settings', Icon: Settings },
];

export default function AdminDashboard({ onBackToSite }) {
  const { settings, isAdminAuthenticated, logoutAdmin } = useWebsite();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = useCallback((type, message) => {
    setToast({ type, message, id: Date.now() });
    window.setTimeout(() => {
      setToast((current) => (current && current.message === message ? null : current));
    }, 4000);
  }, []);

  // Public visitors must never see the admin dashboard without authenticating
  if (!isAdminAuthenticated) {
    return (
      <AdminLogin
        onBackToSite={onBackToSite}
        onLoginSuccess={() => {
          setActiveTab('overview');
          notify('success', 'Signed in to Admin Dashboard.');
        }}
      />
    );
  }

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
  };

  const handleLogout = () => {
    logoutAdmin();
    onBackToSite();
  };

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar--open' : ''}`}>
        <div className="admin-sidebar__top">
          <div className="admin-sidebar__brand">
            <span className="navbar__logo-mark" aria-hidden="true">
              {(settings.logoText || 'IC').slice(0, 3).toUpperCase()}
            </span>
            <div>
              <strong>{settings.websiteName}</strong>
              <span>Admin Panel</span>
            </div>
          </div>

          <button
            type="button"
            className="admin-sidebar__close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close admin sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="admin-sidebar__nav" aria-label="Admin navigation">
          {NAV_ITEMS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className={`admin-nav-btn ${activeTab === id ? 'admin-nav-btn--active' : ''}`}
              onClick={() => handleSelectTab(id)}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <button
            type="button"
            className="admin-nav-btn"
            onClick={onBackToSite}
          >
            <ExternalLink size={18} />
            <span>View Public Website</span>
          </button>

          <button
            type="button"
            className="admin-nav-btn admin-nav-btn--logout"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="admin-sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar__left">
            <button
              type="button"
              className="admin-topbar__menu"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
            >
              <Menu size={20} />
            </button>
            <span className="admin-topbar__title">
              {NAV_ITEMS.find((i) => i.id === activeTab)?.label || 'Admin Dashboard'}
            </span>
          </div>

          <div className="admin-topbar__right">
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={onBackToSite}
            >
              <ExternalLink size={15} />
              <span>Public Homepage</span>
            </button>
            <button
              type="button"
              className="btn btn--danger-outline btn--sm"
              onClick={handleLogout}
            >
              <LogOut size={15} />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <main className="admin-content">
          {toast && (
            <div
              className={`toast ${toast.type === 'error' ? 'toast--error' : 'toast--success'}`}
              role="status"
            >
              {toast.type === 'error' ? (
                <AlertCircle size={18} />
              ) : (
                <CheckCircle2 size={18} />
              )}
              <span>{toast.message}</span>
            </div>
          )}

          {activeTab === 'overview' && (
            <DashboardOverview
              onNavigateTab={handleSelectTab}
              onNotify={notify}
            />
          )}
          {activeTab === 'categories' && <ManageCategories onNotify={notify} />}
          {activeTab === 'services' && <ManageServices onNotify={notify} />}
          {activeTab === 'settings' && <WebsiteSettings onNotify={notify} />}
        </main>
      </div>
    </div>
  );
}

