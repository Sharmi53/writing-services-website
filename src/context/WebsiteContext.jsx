import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { ADMIN_CONFIG } from '../config/adminConfig';
import {
  loadWebsiteData,
  saveWebsiteData,
  resetWebsiteData,
  exportWebsiteDataAsJson,
  parseImportedBackup,
  loadAdminSession,
  saveAdminSession,
} from '../utils/storage';

const WebsiteContext = createContext(null);

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function WebsiteProvider({ children }) {
  const [websiteData, setWebsiteData] = useState(() => loadWebsiteData());
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => loadAdminSession());

  useEffect(() => {
    saveWebsiteData(websiteData);
  }, [websiteData]);

  useEffect(() => {
    if (websiteData.settings?.websiteName) {
      document.title = `${websiteData.settings.websiteName} — Professional Writing Services`;
    }
  }, [websiteData.settings?.websiteName]);

  const loginAdmin = useCallback((username, password) => {
    const trimmedUser = String(username || '').trim();
    if (
      trimmedUser === ADMIN_CONFIG.username &&
      String(password || '') === ADMIN_CONFIG.password
    ) {
      setIsAdminAuthenticated(true);
      saveAdminSession(true);
      return { ok: true };
    }
    return { ok: false, error: 'Invalid username or password. Please try again.' };
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdminAuthenticated(false);
    saveAdminSession(false);
  }, []);

  const addCategory = useCallback((categoryInput) => {
    const newCategory = {
      id: createId('cat'),
      name: categoryInput.name.trim(),
      description: (categoryInput.description || '').trim(),
      icon: categoryInput.icon || 'FileText',
    };
    setWebsiteData((prev) => ({
      ...prev,
      categories: [...prev.categories, newCategory],
    }));
    return newCategory;
  }, []);

  const updateCategory = useCallback((categoryId, updates) => {
    setWebsiteData((prev) => ({
      ...prev,
      categories: prev.categories.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              name: updates.name.trim(),
              description: (updates.description || '').trim(),
              icon: updates.icon || cat.icon || 'FileText',
            }
          : cat
      ),
    }));
  }, []);

  const deleteCategory = useCallback((categoryId) => {
    setWebsiteData((prev) => ({
      ...prev,
      categories: prev.categories.filter((cat) => cat.id !== categoryId),
      services: prev.services.filter((srv) => srv.categoryId !== categoryId),
    }));
  }, []);

  const addService = useCallback((serviceInput) => {
    const newService = {
      id: createId('srv'),
      categoryId: serviceInput.categoryId,
      name: serviceInput.name.trim(),
      description: serviceInput.description.trim(),
      price: Number(serviceInput.price),
      available: Boolean(serviceInput.available),
    };
    setWebsiteData((prev) => ({
      ...prev,
      services: [...prev.services, newService],
    }));
    return newService;
  }, []);

  const updateService = useCallback((serviceId, updates) => {
    setWebsiteData((prev) => ({
      ...prev,
      services: prev.services.map((srv) =>
        srv.id === serviceId
          ? {
              ...srv,
              categoryId: updates.categoryId,
              name: updates.name.trim(),
              description: updates.description.trim(),
              price: Number(updates.price),
              available: Boolean(updates.available),
            }
          : srv
      ),
    }));
  }, []);

  const deleteService = useCallback((serviceId) => {
    setWebsiteData((prev) => ({
      ...prev,
      services: prev.services.filter((srv) => srv.id !== serviceId),
    }));
  }, []);

  const updateSettings = useCallback((newSettings) => {
    setWebsiteData((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...newSettings,
      },
    }));
  }, []);

  const exportBackup = useCallback(() => {
    exportWebsiteDataAsJson(websiteData);
  }, [websiteData]);

  const importBackup = useCallback((jsonText) => {
    const result = parseImportedBackup(jsonText);
    if (!result.ok) {
      return result;
    }
    setWebsiteData(result.data);
    saveWebsiteData(result.data);
    return { ok: true };
  }, []);

  const resetToDefaults = useCallback(() => {
    const fresh = resetWebsiteData();
    setWebsiteData(fresh);
  }, []);

  return (
    <WebsiteContext.Provider
      value={{
        settings: websiteData.settings,
        categories: websiteData.categories,
        services: websiteData.services,
        isAdminAuthenticated,
        loginAdmin,
        logoutAdmin,
        addCategory,
        updateCategory,
        deleteCategory,
        addService,
        updateService,
        deleteService,
        updateSettings,
        exportBackup,
        importBackup,
        resetToDefaults,
      }}
    >
      {children}
    </WebsiteContext.Provider>
  );
}

export function useWebsite() {
  const ctx = useContext(WebsiteContext);
  if (!ctx) {
    throw new Error('useWebsite must be used within a WebsiteProvider');
  }
  return ctx;
}

