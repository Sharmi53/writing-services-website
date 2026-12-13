import {
  FolderKanban,
  FileSpreadsheet,
  CheckCircle2,
  Settings,
  Download,
  ArrowRight,
  Info,
} from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';
import { formatINR } from '../utils/whatsapp';
import { getCategoryIconComponent } from '../utils/icons';

export default function DashboardOverview({ onNavigateTab, onNotify }) {
  const { categories, services, settings, exportBackup } = useWebsite();

  const availableServices = services.filter((s) => s.available !== false).length;
  const unavailableServices = services.length - availableServices;

  const handleExport = () => {
    exportBackup();
    onNotify('success', 'JSON backup exported successfully.');
  };

  return (
    <div className="admin-section">
      <div className="admin-section__header">
        <div>
          <h2>Dashboard Overview</h2>
          <p>
            Manage categories, service pricing, and public content for{' '}
            <strong>{settings.websiteName}</strong>.
          </p>
        </div>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={handleExport}
        >
          <Download size={16} />
          <span>Export Backup</span>
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--blue">
            <FolderKanban size={22} />
          </div>
          <div>
            <span className="stat-card__label">Total Categories</span>
            <strong className="stat-card__value">{categories.length}</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--emerald">
            <FileSpreadsheet size={22} />
          </div>
          <div>
            <span className="stat-card__label">Total Services</span>
            <strong className="stat-card__value">{services.length}</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--amber">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <span className="stat-card__label">Active / Unavailable</span>
            <strong className="stat-card__value">
              {availableServices}{' '}
              <span className="stat-card__sub">/ {unavailableServices} paused</span>
            </strong>
          </div>
        </div>
      </div>

      <div className="overview-grid">
        <div className="admin-card">
          <div className="admin-card__header">
            <h3>Categories Breakdown</h3>
            <button
              type="button"
              className="btn-link"
              onClick={() => onNavigateTab('categories')}
            >
              Manage Categories <ArrowRight size={14} />
            </button>
          </div>

          {categories.length > 0 ? (
            <div className="overview-list">
              {categories.map((cat) => {
                const catServices = services.filter((s) => s.categoryId === cat.id);
                const Icon = getCategoryIconComponent(cat.icon);
                const minPrice =
                  catServices.length > 0
                    ? Math.min(...catServices.map((s) => Number(s.price) || 0))
                    : null;

                return (
                  <div key={cat.id} className="overview-list__item">
                    <div className="overview-list__left">
                      <span className="overview-list__icon">
                        <Icon size={18} />
                      </span>
                      <div>
                        <strong>{cat.name}</strong>
                        <span>
                          {catServices.length}{' '}
                          {catServices.length === 1 ? 'service' : 'services'}
                        </span>
                      </div>
                    </div>
                    <div className="overview-list__right">
                      {minPrice !== null ? (
                        <span className="badge badge--neutral">
                          From {formatINR(minPrice)}
                        </span>
                      ) : (
                        <span className="badge badge--muted">Empty</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="muted-text">
              No categories created yet. Add your first category to start listing
              services.
            </p>
          )}
        </div>

        <div className="admin-card">
          <div className="admin-card__header">
            <h3>Quick Actions</h3>
          </div>
          <div className="quick-actions">
            <button
              type="button"
              className="quick-action-btn"
              onClick={() => onNavigateTab('categories')}
            >
              <FolderKanban size={20} />
              <div>
                <strong>Add or Edit Categories</strong>
                <span>Organize your writing offerings cleanly</span>
              </div>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              className="quick-action-btn"
              onClick={() => onNavigateTab('services')}
            >
              <FileSpreadsheet size={20} />
              <div>
                <strong>Manage Services &amp; Pricing</strong>
                <span>Update INR prices, descriptions &amp; availability</span>
              </div>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              className="quick-action-btn"
              onClick={() => onNavigateTab('settings')}
            >
              <Settings size={20} />
              <div>
                <strong>Website Settings &amp; Backup</strong>
                <span>Edit hero copy, WhatsApp number, import/export JSON</span>
              </div>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="alert alert--info">
        <Info size={18} />
        <div>
          <strong>LocalStorage Persistence Notice:</strong> Changes saved here are stored
          in this browser&apos;s LocalStorage and appear immediately on the public
          homepage on this device. Because there is no backend database, changes do not
          automatically sync across separate visitor devices. Use{' '}
          <strong>Export Backup</strong> to save or transfer your configuration.
        </div>
      </div>
    </div>
  );
}

