// src/services/dataService.js
import axios from 'axios';
import * as mockData from '../data/mockData';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';
const USE_MOCK_FALLBACK = import.meta.env.VITE_ENABLE_MOCK_FALLBACK === 'true';

// Generic fetcher with fallback
const fetchWithFallback = async (endpoint, mockKey) => {
  try {
    const response = await axios.get(`${API_BASE_URL}${endpoint}`, { timeout: 2000 });
    return response.data;
  } catch (error) {
    if (USE_MOCK_FALLBACK) {
      console.warn(`[dataService] API call to ${endpoint} failed. Falling back to local mock data.`, error.message);
      return mockData[mockKey];
    }
    throw error;
  }
};

export const dataService = {
  getCountries: () => fetchWithFallback('/countries', 'countries'),
  getCoastalSites: () => fetchWithFallback('/sites', 'coastalSites'),
  getAlerts: () => fetchWithFallback('/alerts', 'alerts'),
  getClimateRecords: () => fetchWithFallback('/climate', 'climateRecords'),
  getWaterLevels: () => fetchWithFallback('/water-levels', 'waterLevels'),
  getBiodiversity: () => fetchWithFallback('/biodiversity', 'biodiversityIndicators'),
  getEcosystemServices: () => fetchWithFallback('/ecosystem-services', 'ecosystemServices'),
  getPredictions: () => fetchWithFallback('/predictions', 'predictions'),
};
