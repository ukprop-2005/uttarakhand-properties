import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../api/client';
import { COMPANY } from '../utils/constants';

const DEFAULT_SETTINGS = {
  companyName: COMPANY.name,
  ownerName: COMPANY.owner,
  tagline: COMPANY.tagline,
  establishedYear: COMPANY.established,
  primaryPhone: COMPANY.phones[0],
  secondaryPhone: COMPANY.phones[1],
  email: '',
  officeAddress: 'New Delhi, Delhi, India',
  mapsEmbedQuery: 'New Delhi, India',
  mapsEmbedUrl: '',
  businessHours: [
    { day: 'Monday – Saturday', hours: '9:30 AM – 7:00 PM', isClosed: false },
    { day: 'Sunday', hours: '10:30 AM – 5:00 PM (By Appointment)', isClosed: false },
  ],
};

const SettingsContext = createContext({
  settings: DEFAULT_SETTINGS,
  refreshSettings: async () => {},
});

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  const refreshSettings = useCallback(async () => {
    try {
      const { data } = await api.get('/settings');
      if (data.success && data.settings) {
        setSettings((prev) => ({ ...prev, ...data.settings }));
      }
    } catch {
      // Keep default company info gracefully if API is temporarily unavailable
    }
  }, []);

  useEffect(() => {
    refreshSettings();
  }, [refreshSettings]);

  return (
    <SettingsContext.Provider value={{ settings, setSettings, refreshSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
