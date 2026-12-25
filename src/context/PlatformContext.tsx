import React, { createContext, useContext, useEffect, useState } from 'react';
import type {
  Article,
  Community,
  CurrencyCode,
  Developer,
  LanguageCode,
  Lead,
  LeadStatus,
  Property,
  PropertyStatus,
} from '../types';
import { INITIAL_PROPERTIES } from '../data/properties';
import { INITIAL_DEVELOPERS } from '../data/developers';
import { INITIAL_COMMUNITIES } from '../data/locations';
import { INITIAL_LEADS } from '../data/leads';
import { INITIAL_ARTICLES } from '../data/articles';

const STORAGE_KEYS = {
  PROPERTIES: 'meridian_properties_v1',
  DEVELOPERS: 'meridian_developers_v1',
  COMMUNITIES: 'meridian_communities_v1',
  LEADS: 'meridian_leads_v1',
  FAVORITES: 'meridian_favorites_v1',
  CURRENCY: 'meridian_currency_v1',
  LANGUAGE: 'meridian_language_v1',
};

interface PlatformContextValue {
  properties: Property[];
  publicProperties: Property[];
  developers: Developer[];
  communities: Community[];
  leads: Lead[];
  articles: Article[];
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  language: LanguageCode;
  setLanguage: (l: LanguageCode) => void;
  activeCountry: string;
  setActiveCountry: (c: string) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  compareIds: string[];
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  addProperty: (prop: Property) => void;
  updateProperty: (id: string, updates: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  bulkUpdateProperties: (ids: string[], updates: Partial<Property>) => void;
  addDeveloper: (dev: Developer) => void;
  addCommunity: (comm: Community) => void;
  addLead: (lead: Omit<Lead, 'id' | 'createdAt' | 'status'>) => void;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
  updateLeadNotes: (id: string, notes: string) => void;
  getDeveloperById: (id: string) => Developer | undefined;
  getCommunityById: (id: string) => Community | undefined;
  getPropertiesByDeveloper: (developerId: string, publicOnly?: boolean) => Property[];
  getPropertiesByCommunity: (communityId: string, publicOnly?: boolean) => Property[];
  resetDemoData: () => void;
}

const PlatformContext = createContext<PlatformContextValue | undefined>(undefined);

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // ignore storage errors
  }
  return fallback;
}

const PUBLIC_STATUSES: PropertyStatus[] = ['Published', 'Upcoming', 'Available', 'Completed'];

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<Property[]>(() =>
    loadFromStorage(STORAGE_KEYS.PROPERTIES, INITIAL_PROPERTIES)
  );
  const [developers, setDevelopers] = useState<Developer[]>(() =>
    loadFromStorage(STORAGE_KEYS.DEVELOPERS, INITIAL_DEVELOPERS)
  );
  const [communities, setCommunities] = useState<Community[]>(() =>
    loadFromStorage(STORAGE_KEYS.COMMUNITIES, INITIAL_COMMUNITIES)
  );
  const [leads, setLeads] = useState<Lead[]>(() =>
    loadFromStorage(STORAGE_KEYS.LEADS, INITIAL_LEADS)
  );
  const [articles] = useState<Article[]>(INITIAL_ARTICLES);
  const [currency, setCurrency] = useState<CurrencyCode>(() =>
    loadFromStorage(STORAGE_KEYS.CURRENCY, 'AED')
  );
  const [language, setLanguage] = useState<LanguageCode>(() =>
    loadFromStorage(STORAGE_KEYS.LANGUAGE, 'en')
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    loadFromStorage(STORAGE_KEYS.FAVORITES, [])
  );
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [activeCountry, setActiveCountry] = useState<string>('All');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(properties));
  }, [properties]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DEVELOPERS, JSON.stringify(developers));
  }, [developers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMMUNITIES, JSON.stringify(communities));
  }, [communities]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENCY, JSON.stringify(currency));
  }, [currency]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, JSON.stringify(language));
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const publicProperties = properties.filter((p) => PUBLIC_STATUSES.includes(p.status));

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const clearCompare = () => setCompareIds([]);

  const addProperty = (prop: Property) => {
    setProperties((prev) => [prop, ...prev]);
  };

  const updateProperty = (id: string, updates: Partial<Property>) => {
    setProperties((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString().slice(0, 10) } : p
      )
    );
  };

  const deleteProperty = (id: string) => {
    setProperties((prev) => prev.filter((p) => p.id !== id));
  };

  const bulkUpdateProperties = (ids: string[], updates: Partial<Property>) => {
    setProperties((prev) =>
      prev.map((p) =>
        ids.includes(p.id)
          ? { ...p, ...updates, updatedAt: new Date().toISOString().slice(0, 10) }
          : p
      )
    );
  };

  const addDeveloper = (dev: Developer) => {
    setDevelopers((prev) => [...prev, dev]);
  };

  const addCommunity = (comm: Community) => {
    setCommunities((prev) => [...prev, comm]);
  };

  const addLead = (leadData: Omit<Lead, 'id' | 'createdAt' | 'status'>) => {
    const newLead: Lead = {
      ...leadData,
      id: `lead-${Date.now()}`,
      status: 'New',
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
    };
    setLeads((prev) => [newLead, ...prev]);
  };

  const updateLeadStatus = (id: string, status: LeadStatus) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
  };

  const updateLeadNotes = (id: string, notes: string) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, notes } : l)));
  };

  const getDeveloperById = (id: string) => developers.find((d) => d.id === id);
  const getCommunityById = (id: string) => communities.find((c) => c.id === id);

  const getPropertiesByDeveloper = (developerId: string, publicOnly = true) => {
    const source = publicOnly ? publicProperties : properties;
    return source.filter((p) => p.developerId === developerId);
  };

  const getPropertiesByCommunity = (communityId: string, publicOnly = true) => {
    const source = publicOnly ? publicProperties : properties;
    return source.filter((p) => p.communityId === communityId);
  };

  const resetDemoData = () => {
    setProperties(INITIAL_PROPERTIES);
    setDevelopers(INITIAL_DEVELOPERS);
    setCommunities(INITIAL_COMMUNITIES);
    setLeads(INITIAL_LEADS);
    setFavorites([]);
    setCompareIds([]);
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
  };

  return (
    <PlatformContext.Provider
      value={{
        properties,
        publicProperties,
        developers,
        communities,
        leads,
        articles,
        currency,
        setCurrency,
        language,
        setLanguage,
        activeCountry,
        setActiveCountry,
        favorites,
        toggleFavorite,
        compareIds,
        toggleCompare,
        clearCompare,
        addProperty,
        updateProperty,
        deleteProperty,
        bulkUpdateProperties,
        addDeveloper,
        addCommunity,
        addLead,
        updateLeadStatus,
        updateLeadNotes,
        getDeveloperById,
        getCommunityById,
        getPropertiesByDeveloper,
        getPropertiesByCommunity,
        resetDemoData,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
};

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider');
  return ctx;
}
