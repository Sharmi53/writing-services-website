import { useState, useMemo, useEffect } from 'react';
import { Plus, Pencil, Trash2, Check, X, Search } from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';
import { formatINR } from '../utils/whatsapp';
import ConfirmModal from '../components/ConfirmModal';

export default function ManageServices({ onNotify }) {
  const { categories, services, addService, updateService, deleteService } =
    useWebsite();

  const [form, setForm] = useState({
    name: '',
    categoryId: categories[0]?.id || '',
    description: '',
    price: '',
    available: true,
  });
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');
  const [filterCategoryId, setFilterCategoryId] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);

  useEffect(() => {
    if (!form.categoryId && categories.length > 0) {
      setForm((prev) => ({ ...prev, categoryId: categories[0].id }));
    }
  }, [categories, form.categoryId]);

  const categoryMap = useMemo(() => {
    const map = {};
    categories.forEach((cat) => {
      map[cat.id] = cat.name;
    });
    return map;
  }, [categories]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((srv) => {
      if (filterCategoryId !== 'all' && srv.categoryId !== filterCategoryId) {
        return false;
      }
      if (!q) return true;
      return (
        srv.name.toLowerCase().includes(q) ||
        srv.description.toLowerCase().includes(q)
      );
    });
  }, [services, filterCategoryId, searchQuery]);

  const resetForm = () => {
    setForm({
      name: '',
      categoryId: categories[0]?.id || '',
      description: '',
      price: '',
      available: true,
    });
    setEditingId(null);
    setFormError('');
  };

  const handleEditStart = (service) => {
    setEditingId(service.id);
    setForm({
      name: service.name,
      categoryId: service.categoryId,
      description: service.description,
      price: String(service.price),
      available: service.available !== false,
    });
    setFormError('');
  };

  const handleToggleAvailability = (service) => {
    updateService(service.id, {
      ...service,
      available: !(service.available !== false),
    });
    onNotify(
      'success',
      `"${service.name}" marked as ${
        service.available !== false ? 'Unavailable' : 'Available'
      }.`
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (categories.length === 0) {
      setFormError('Please create at least one category before adding a service.');
      return;
    }

    const trimmedName = form.name.trim();
    const trimmedDesc = form.description.trim();
    const numericPrice = Number(form.price);

    if (!trimmedName) {
      setFormError('Service name is required.');
      return;
    }
    if (!form.categoryId || !categoryMap[form.categoryId]) {
      setFormError('Please select a valid category.');
      return;
    }
    if (!trimmedDesc) {
      setFormError('Service description is required.');
      return;
    }
    if (form.price === '' || !Number.isFinite(numericPrice) || numericPrice < 0) {
      setFormError('Please enter a valid price in INR (0 or greater).');
      return;
    }

    const payload = {
      name: trimmedName,
      categoryId: form.categoryId,
      description: trimmedDesc,
      price: numericPrice,
      available: form.available,
    };

    if (editingId) {
      updateService(editingId, payload);
      onNotify('success', `Service "${trimmedName}" updated.`);
    } else {
      addService(payload);
      onNotify('success', `Service "${trimmedName}" added.`);
    }
    resetForm();
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    deleteService(pendingDelete.id);
    if (editingId === pendingDelete.id) {
      resetForm();
    }
    onNotify('success', `Deleted service "${pendingDelete.name}".`);
    setPendingDelete(null);
  };

  return (
    <div className="admin-section">
      <div className="admin-section__header">
        <div>
          <h2>Manage Services</h2>
          <p>
            Add new writing services, adjust INR prices, update descriptions, or
            pause availability.
          </p>
        </div>
      </div>

      <div className="admin-split-grid admin-split-grid--services">
        <div className="admin-card">
          <div className="admin-card__header">
            <h3>{editingId ? 'Edit Service' : 'Add New Service'}</h3>
            {editingId && (
              <button
                type="button"
                className="btn-link"
                onClick={resetForm}
              >
                <X size={14} /> Cancel Edit
              </button>
            )}
          </div>

          {formError && (
            <div className="alert alert--error" role="alert">
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="admin-form" noValidate>
            <div className="form-group">
              <label htmlFor="srv-name">Service Name *</label>
              <input
                id="srv-name"
                type="text"
                placeholder="e.g., Investor Pitch Deck"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="srv-category">Category *</label>
              <select
                id="srv-category"
                value={form.categoryId}
                onChange={(e) =>
                  setForm((f) => ({ ...f, categoryId: e.target.value }))
                }
                disabled={categories.length === 0}
              >
                {categories.length === 0 ? (
                  <option value="">No categories available</option>
                ) : (
                  categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))
                )}
              </select>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="srv-price">Price (INR ₹) *</label>
                <input
                  id="srv-price"
                  type="number"
                  min="0"
                  step="1"
                  placeholder="e.g., 5000"
                  value={form.price}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, price: e.target.value }))
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="srv-status">Availability Status</label>
                <select
                  id="srv-status"
                  value={form.available ? 'available' : 'unavailable'}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      available: e.target.value === 'available',
                    }))
                  }
                >
                  <option value="available">Available</option>
                  <option value="unavailable">Unavailable</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="srv-description">Description *</label>
              <textarea
                id="srv-description"
                rows={4}
                placeholder="Clear, concise description displayed on the service card and WhatsApp message..."
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                required
              />
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn--primary"
                disabled={categories.length === 0}
              >
                {editingId ? <Check size={16} /> : <Plus size={16} />}
                <span>{editingId ? 'Save Service' : 'Add Service'}</span>
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="admin-card">
          <div className="admin-card__header admin-card__header--wrap">
            <h3>All Services ({filteredServices.length})</h3>

            <div className="admin-filters">
              <div className="admin-search-mini">
                <Search size={15} />
                <input
                  type="search"
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Filter services by name"
                />
              </div>

              <select
                value={filterCategoryId}
                onChange={(e) => setFilterCategoryId(e.target.value)}
                aria-label="Filter services by category"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredServices.length > 0 ? (
            <div className="admin-list">
              {filteredServices.map((srv) => {
                const isAvailable = srv.available !== false;
                return (
                  <div key={srv.id} className="admin-list__item admin-list__item--service">
                    <div className="admin-list__info">
                      <div>
                        <div className="admin-list__title-row">
                          <strong>{srv.name}</strong>
                          <span className="badge badge--price">
                            {formatINR(srv.price)}
                          </span>
                          <span className="badge badge--neutral">
                            {categoryMap[srv.categoryId] || 'Uncategorized'}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleAvailability(srv)}
                            className={`badge-toggle ${
                              isAvailable
                                ? 'badge-toggle--active'
                                : 'badge-toggle--paused'
                            }`}
                            title="Click to toggle availability"
                          >
                            {isAvailable ? 'Available' : 'Unavailable'}
                          </button>
                        </div>
                        <p className="admin-list__desc">{srv.description}</p>
                      </div>
                    </div>

                    <div className="admin-list__actions">
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => handleEditStart(srv)}
                        title={`Edit ${srv.name}`}
                        aria-label={`Edit ${srv.name}`}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn icon-btn--danger"
                        onClick={() => setPendingDelete(srv)}
                        title={`Delete ${srv.name}`}
                        aria-label={`Delete ${srv.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <p>No services match the current filter.</p>
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={Boolean(pendingDelete)}
        title="Delete Service?"
        message={
          pendingDelete
            ? `Are you sure you want to delete "${pendingDelete.name}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Service"
        variant="danger"
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}

