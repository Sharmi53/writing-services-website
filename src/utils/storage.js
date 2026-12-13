import { DEFAULT_WEBSITE_DATA } from '../config/defaultData';
import { ADMIN_CONFIG } from '../config/adminConfig';

const STORAGE_KEY = 'inkcraft_website_data_v1';

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function mergeWithDefaults(parsed) {
  const defaults = deepClone(DEFAULT_WEBSITE_DATA);
  if (!parsed || typeof parsed !== 'object') {
    return defaults;
  }

  return {
    settings: {
      ...defaults.settings,
      ...(parsed.settings && typeof parsed.settings === 'object' ? parsed.settings : {}),
      aboutHighlights:
        Array.isArray(parsed.settings?.aboutHighlights) &&
        parsed.settings.aboutHighlights.length > 0
          ? parsed.settings.aboutHighlights
          : defaults.settings.aboutHighlights,
    },
    categories: Array.isArray(parsed.categories)
      ? parsed.categories
      : defaults.categories,
    services: Array.isArray(parsed.services)
      ? parsed.services
      : defaults.services,
  };
}

/**
 * Loads website data from LocalStorage.
 * Initializes with sample categories/services on first visit only.
 */
export function loadWebsiteData() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = deepClone(DEFAULT_WEBSITE_DATA);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    return mergeWithDefaults(parsed);
  } catch (err) {
    console.error('Failed to read from LocalStorage:', err);
    return deepClone(DEFAULT_WEBSITE_DATA);
  }
}

export function saveWebsiteData(data) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (err) {
    console.error('Failed to save to LocalStorage:', err);
    return false;
  }
}

export function resetWebsiteData() {
  const fresh = deepClone(DEFAULT_WEBSITE_DATA);
  saveWebsiteData(fresh);
  return fresh;
}

export function exportWebsiteDataAsJson(data) {
  const payload = {
    exportedAt: new Date().toISOString(),
    app: 'inkcraft-writing-services',
    version: 1,
    data,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const dateStamp = new Date().toISOString().slice(0, 10);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `writing-services-backup-${dateStamp}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

/**
 * Validates and normalizes an imported JSON backup file.
 * Supports both wrapped { data: { settings, categories, services } } and raw { settings, categories, services }.
 */
export function parseImportedBackup(rawText) {
  try {
    const parsed = JSON.parse(rawText);
    const candidate =
      parsed && typeof parsed === 'object' && parsed.data && typeof parsed.data === 'object'
        ? parsed.data
        : parsed;

    if (!candidate || typeof candidate !== 'object') {
      return { ok: false, error: 'Invalid backup file format.' };
    }

    if (!Array.isArray(candidate.categories) || !Array.isArray(candidate.services)) {
      return {
        ok: false,
        error: 'Backup must include valid "categories" and "services" lists.',
      };
    }

    const validCategories = candidate.categories
      .filter((cat) => cat && typeof cat.name === 'string' && cat.name.trim())
      .map((cat, idx) => ({
        id: String(cat.id || `cat-${Date.now()}-${idx}`),
        name: cat.name.trim(),
        description: typeof cat.description === 'string' ? cat.description.trim() : '',
        icon: typeof cat.icon === 'string' ? cat.icon : 'FileText',
      }));

    const categoryIds = new Set(validCategories.map((c) => c.id));

    const validServices = candidate.services
      .filter(
        (srv) =>
          srv &&
          typeof srv.name === 'string' &&
          srv.name.trim() &&
          categoryIds.has(String(srv.categoryId))
      )
      .map((srv, idx) => ({
        id: String(srv.id || `srv-${Date.now()}-${idx}`),
        categoryId: String(srv.categoryId),
        name: srv.name.trim(),
        description: typeof srv.description === 'string' ? srv.description.trim() : '',
        price: Number.isFinite(Number(srv.price)) && Number(srv.price) >= 0 ? Number(srv.price) : 0,
        available: typeof srv.available === 'boolean' ? srv.available : true,
      }));

    const normalized = mergeWithDefaults({
      settings: candidate.settings,
      categories: validCategories,
      services: validServices,
    });

    return { ok: true, data: normalized };
  } catch {
    return { ok: false, error: 'Could not parse JSON file. Please select a valid backup.' };
  }
}

export function loadAdminSession() {
  try {
    return window.sessionStorage.getItem(ADMIN_CONFIG.sessionStorageKey) === 'authenticated';
  } catch {
    return false;
  }
}

export function saveAdminSession(isAuthenticated) {
  try {
    if (isAuthenticated) {
      window.sessionStorage.setItem(ADMIN_CONFIG.sessionStorageKey, 'authenticated');
    } else {
      window.sessionStorage.removeItem(ADMIN_CONFIG.sessionStorageKey);
    }
  } catch {
    // Ignore storage restriction errors
  }
}

