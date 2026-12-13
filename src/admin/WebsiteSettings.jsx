import { useState, useRef, useEffect } from 'react';
import { Save, Download, Upload, RotateCcw, AlertCircle } from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';
import { normalizeWhatsAppNumber } from '../utils/whatsapp';
import ConfirmModal from '../components/ConfirmModal';

export default function WebsiteSettings({ onNotify }) {
  const {
    settings,
    updateSettings,
    exportBackup,
    importBackup,
    resetToDefaults,
  } = useWebsite();

  const [form, setForm] = useState(settings);
  const [formError, setFormError] = useState('');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setFormError('');

    if (!form.websiteName.trim()) {
      setFormError('Website name is required.');
      return;
    }
    if (!form.heroHeading.trim()) {
      setFormError('Hero heading is required.');
      return;
    }
    const cleanWa = String(form.whatsappNumber || '').replace(/\D/g, '');
    if (cleanWa.length < 10) {
      setFormError('Please enter a valid WhatsApp phone number (at least 10 digits).');
      return;
    }

    updateSettings({
      ...form,
      websiteName: form.websiteName.trim(),
      logoText: (form.logoText || 'IC').trim().slice(0, 3).toUpperCase(),
      heroHeading: form.heroHeading.trim(),
      heroDescription: form.heroDescription.trim(),
      whatsappNumber: normalizeWhatsAppNumber(form.whatsappNumber),
      aboutHeading: form.aboutHeading.trim(),
      aboutDescription: form.aboutDescription.trim(),
      contactEmail: form.contactEmail.trim(),
      contactPhone: form.contactPhone.trim(),
      contactAddress: form.contactAddress.trim(),
      contactHours: form.contactHours.trim(),
    });

    onNotify('success', 'Website settings saved and applied to homepage.');
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const result = importBackup(text);
      if (result.ok) {
        onNotify('success', 'Website data imported from JSON backup.');
      } else {
        onNotify('error', result.error || 'Failed to import backup.');
      }
    } catch {
      onNotify('error', 'Could not read the selected JSON file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleConfirmReset = () => {
    resetToDefaults();
    setConfirmResetOpen(false);
    onNotify('success', 'Website reset to default sample categories, services, and settings.');
  };

  return (
    <div className="admin-section">
      <div className="admin-section__header">
        <div>
          <h2>Website Settings &amp; Backups</h2>
          <p>
            Customize branding, hero messaging, WhatsApp ordering number, About Us
            copy, and manage JSON backups.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="settings-stack" noValidate>
        {formError && (
          <div className="alert alert--error" role="alert">
            <AlertCircle size={18} />
            <span>{formError}</span>
          </div>
        )}

        <div className="admin-card">
          <div className="admin-card__header">
            <h3>Brand &amp; Hero Content</h3>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="set-website-name">Website Name *</label>
              <input
                id="set-website-name"
                type="text"
                value={form.websiteName}
                onChange={(e) => handleChange('websiteName', e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="set-logo-text">Logo Monogram (1-3 chars)</label>
              <input
                id="set-logo-text"
                type="text"
                maxLength={3}
                value={form.logoText}
                onChange={(e) => handleChange('logoText', e.target.value)}
                placeholder="IC"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="set-hero-heading">Hero Heading *</label>
            <input
              id="set-hero-heading"
              type="text"
              value={form.heroHeading}
              onChange={(e) => handleChange('heroHeading', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="set-hero-desc">Hero Description</label>
            <textarea
              id="set-hero-desc"
              rows={3}
              value={form.heroDescription}
              onChange={(e) => handleChange('heroDescription', e.target.value)}
            />
          </div>
        </div>

        <div className="admin-card">
          <div className="admin-card__header">
            <h3>WhatsApp &amp; Contact Information</h3>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="set-whatsapp">WhatsApp Order Number *</label>
              <input
                id="set-whatsapp"
                type="text"
                placeholder="919800157525"
                value={form.whatsappNumber}
                onChange={(e) => handleChange('whatsappNumber', e.target.value)}
                required
              />
              <small className="field-hint">
                Click-to-Chat link target: wa.me/{normalizeWhatsAppNumber(form.whatsappNumber)}
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="set-contact-phone">Display Phone Number</label>
              <input
                id="set-contact-phone"
                type="text"
                value={form.contactPhone}
                onChange={(e) => handleChange('contactPhone', e.target.value)}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="set-contact-email">Contact Email</label>
              <input
                id="set-contact-email"
                type="email"
                value={form.contactEmail}
                onChange={(e) => handleChange('contactEmail', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="set-contact-hours">Business Hours</label>
              <input
                id="set-contact-hours"
                type="text"
                value={form.contactHours}
                onChange={(e) => handleChange('contactHours', e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="set-contact-address">Location / Address</label>
            <input
              id="set-contact-address"
              type="text"
              value={form.contactAddress}
              onChange={(e) => handleChange('contactAddress', e.target.value)}
            />
          </div>
        </div>

        <div className="admin-card">
          <div className="admin-card__header">
            <h3>About Us Section</h3>
          </div>

          <div className="form-group">
            <label htmlFor="set-about-heading">About Us Heading</label>
            <input
              id="set-about-heading"
              type="text"
              value={form.aboutHeading}
              onChange={(e) => handleChange('aboutHeading', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="set-about-desc">About Us Content</label>
            <textarea
              id="set-about-desc"
              rows={4}
              value={form.aboutDescription}
              onChange={(e) => handleChange('aboutDescription', e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn--primary">
              <Save size={16} />
              <span>Save Website Settings</span>
            </button>
          </div>
        </div>
      </form>

      <div className="admin-card backup-card">
        <div className="admin-card__header">
          <h3>Data Backup, Import &amp; Reset</h3>
        </div>
        <p className="muted-text">
          Export your categories, services, and website settings as a JSON file,
          restore from an earlier backup, or reset to the default sample catalogue.
        </p>

        <div className="backup-actions">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => {
              exportBackup();
              onNotify('success', 'JSON backup downloaded.');
            }}
          >
            <Download size={16} />
            <span>Export JSON Backup</span>
          </button>

          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={16} />
            <span>Import JSON Backup</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            style={{ display: 'none' }}
          />

          <button
            type="button"
            className="btn btn--danger-outline"
            onClick={() => setConfirmResetOpen(true)}
          >
            <RotateCcw size={16} />
            <span>Reset to Default Sample Data</span>
          </button>
        </div>
      </div>

      <ConfirmModal
        isOpen={confirmResetOpen}
        title="Reset Website to Default Data?"
        message="Are you sure you want to reset all categories, services, and website settings back to the original sample data?"
        warningDetail="All custom edits stored in this browser's LocalStorage will be overwritten. Consider exporting a JSON backup first."
        confirmLabel="Reset to Defaults"
        variant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
}

