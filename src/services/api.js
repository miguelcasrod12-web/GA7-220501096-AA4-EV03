// src/services/api.js
// Configuración para conexión con backend Java (Servlets)
// Autor: Miguel Castro - Evidencia GA7-220501096-AA4-EV03

import axios from 'axios';

// URL base de tu backend Java (Tomcat)
const API_BASE_URL = 'http://localhost:8080/HypnoElectronic';

// Crear instancia de axios con configuración básica
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 segundos de timeout
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded', // Formato que esperan Servlets
  },
});

// Interceptor para debugging (opcional)
api.interceptors.request.use(
  config => {
    console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  error => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

// Interceptor para respuestas
api.interceptors.response.use(
  response => {
    console.log('[API Response]', response.status, response.config.url);
    return response;
  },
  error => {
    console.error('[API Response Error]', error.message);
    return Promise.reject(error);
  }
);

export default api;