import { useState } from 'react';
import { Plus, Pencil, Trash2, Check, X } from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';
import { CATEGORY_ICONS, getCategoryIconComponent } from '../utils/icons';
import ConfirmModal from '../components/ConfirmModal';

const EMPTY_FORM = {
  name: '',
  description: '',
  icon: 'FileText',
};

export default function ManageCategories({ onNotify }) {
  const { categories, services, addCategory, updateCategory, deleteCategory } =
    useWebsite();

  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setFormError('');
  };

  const handleEditStart = (category) => {
    setEditingId(category.id);
    setForm({
      name: category.name,
      description: category.description || '',
      icon: category.icon || 'FileText',
    });
    setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = form.name.trim();
    if (!trimmedName) {
      setFormError('Category name is required.');
      return;
    }

    const duplicate = categories.find(
      (cat) =>
        cat.name.toLowerCase() === trimmedName.toLowerCase() &&
        cat.id !== editingId
    );
    if (duplicate) {
      setFormError('A category with this name already exists.');
      return;
    }

    if (editingId) {
      updateCategory(editingId, form);
      onNotify('success', `Category "${trimmedName}" updated.`);
    } else {
      addCategory(form);
      onNotify('success', `Category "${trimmedName}" added.`);
    }
    resetForm();
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    const count = services.filter((s) => s.categoryId === pendingDelete.id).length;
    deleteCategory(pendingDelete.id);
    if (editingId === pendingDelete.id) {
      resetForm();
    }
    onNotify(
      'success',
      count > 0
        ? `Deleted "${pendingDelete.name}" and its ${count} associated service(s).`
        : `Deleted category "${pendingDelete.name}".`
    );
    setPendingDelete(null);
  };

  const pendingServiceCount = pendingDelete
    ? services.filter((s) => s.categoryId === pendingDelete.id).length
    : 0;

  return (
    <div className="admin-section">
      <div className="admin-section__header">
        <div>
          <h2>Manage Categories</h2>
          <p>
            Create, edit, or delete service categories. Changes appear immediately on
            the public homepage.
          </p>
        </div>
      </div>

      <div className="admin-split-grid">
        <div className="admin-card">
          <div className="admin-card__header">
            <h3>{editingId ? 'Edit Category' : 'Add New Category'}</h3>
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
              <label htmlFor="cat-name">Category Name *</label>
              <input
                id="cat-name"
                type="text"
                placeholder="e.g., Academic Writing Services"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="cat-description">Category Description</label>
              <textarea
                id="cat-description"
                rows={3}
                placeholder="Brief summary of what this category covers..."
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
              />
            </div>

            <div className="form-group">
              <label>Category Icon (Optional)</label>
              <div className="icon-picker">
                {Object.entries(CATEGORY_ICONS).map(([key, { label, Icon }]) => (
                  <button
                    key={key}
                    type="button"
                    className={`icon-picker__item ${
                      form.icon === key ? 'icon-picker__item--active' : ''
                    }`}
                    onClick={() => setForm((f) => ({ ...f, icon: key }))}
                    title={label}
                    aria-label={label}
                  >
                    <Icon size={18} />
                  </button>
                ))}
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn--primary">
                {editingId ? <Check size={16} /> : <Plus size={16} />}
                <span>{editingId ? 'Save Changes' : 'Add Category'}</span>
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
          <div className="admin-card__header">
            <h3>Existing Categories ({categories.length})</h3>
          </div>

          {categories.length > 0 ? (
            <div className="admin-list">
              {categories.map((cat) => {
                const Icon = getCategoryIconComponent(cat.icon);
                const serviceCount = services.filter(
                  (s) => s.categoryId === cat.id
                ).length;

                return (
                  <div key={cat.id} className="admin-list__item">
                    <div className="admin-list__info">
                      <div className="admin-list__icon">
                        <Icon size={19} />
                      </div>
                      <div>
                        <div className="admin-list__title-row">
                          <strong>{cat.name}</strong>
                          <span className="badge badge--neutral">
                            {serviceCount}{' '}
                            {serviceCount === 1 ? 'service' : 'services'}
                          </span>
                        </div>
                        {cat.description && (
                          <p className="admin-list__desc">{cat.description}</p>
                        )}
                      </div>
                    </div>

                    <div className="admin-list__actions">
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => handleEditStart(cat)}
                        title={`Edit ${cat.name}`}
                        aria-label={`Edit ${cat.name}`}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn icon-btn--danger"
                        onClick={() => setPendingDelete(cat)}
                        title={`Delete ${cat.name}`}
                        aria-label={`Delete ${cat.name}`}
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
              <p>No categories found. Add one using the form on the left.</p>
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={Boolean(pendingDelete)}
        title="Delete Category?"
        message={
          pendingDelete
            ? `Are you sure you want to delete "${pendingDelete.name}"?`
            : ''
        }
        warningDetail={
          pendingServiceCount > 0
            ? `Warning: This category currently contains ${pendingServiceCount} service(s). Deleting this category will also permanently delete all associated services.`
            : 'This category currently has no services associated with it.'
        }
        confirmLabel="Delete Category"
        variant="danger"
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}

