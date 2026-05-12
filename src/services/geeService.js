// src/services/geeService.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

/**
 * geeService
 * 
 * This service handles interactions requiring Google Earth Engine (GEE).
 * For security reasons, the frontend NEVER authenticates directly with GEE using private keys.
 * Instead, the frontend requests dynamic tile URLs (map IDs) from the Django backend.
 * The Django backend authenticates with GEE via a Service Account, runs the computation,
 * and returns the tile URL structure to the React app to display in Leaflet.
 */

export const geeService = {
  
  /**
   * Fetch the dynamic tile URL for the NDVI layer.
   * @param {Object} params - Bounding box or specific site parameters.
   * @returns {Promise<string>} The tile URL template (e.g. "https://earthengine.googleapis.com/v1alpha/projects/...")
   */
  getNdviLayerUrl: async (params) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/gee/ndvi`, params);
      return response.data.tileUrl;
    } catch (error) {
      console.error("[geeService] Failed to load NDVI layer from backend", error);
      // Fallback or throw
      throw error;
    }
  },

  /**
   * Fetch the dynamic tile URL for the NDWI (Water Index) layer.
   * @param {Object} params - Parameters for the computation.
   * @returns {Promise<string>}
   */
  getNdwiLayerUrl: async (params) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/gee/ndwi`, params);
      return response.data.tileUrl;
    } catch (error) {
      console.error("[geeService] Failed to load NDWI layer from backend", error);
      throw error;
    }
  }
};
