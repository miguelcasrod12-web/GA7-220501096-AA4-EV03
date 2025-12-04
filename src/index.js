// src/index.js
// Punto de entrada principal de la aplicación React
// Autor: Miguel Castro - Evidencia GA7-220501096-AA4-EV03

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Crear el contenedor raíz
const root = ReactDOM.createRoot(document.getElementById('root'));

// Renderizar la aplicación
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Información de desarrollo (solo en modo desarrollo)
if (process.env.NODE_ENV === 'development') {
  console.log('🚀 HypnoElectronic Frontend iniciado');
  console.log('📅 Fecha:', new Date().toLocaleDateString());
  console.log('🔗 Backend URL: http://localhost:8080/HypnoElectronic');
  console.log('📋 Evidencia: GA7-220501096-AA4-EV03');
  console.log('👨‍💻 Autor: Miguel Castro');
  
  // Verificar conexión con backend (opcional)
  setTimeout(() => {
    console.log('🔍 Verificando conexión con backend Java...');
    fetch('http://localhost:8080/HypnoElectronic/login.jsp')
      .then(response => {
        console.log('✅ Backend Java detectado:', response.status);
      })
      .catch(error => {
        console.warn('⚠️ Backend Java no disponible:', error.message);
        console.log('💡 Ejecuta Tomcat con tu proyecto Java para conexión completa');
      });
  }, 1000);
}