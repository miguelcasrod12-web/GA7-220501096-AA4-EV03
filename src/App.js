// src/App.js
// Aplicación principal React con enrutamiento
// Conecta todos los componentes del frontend
// Autor: Miguel Castro - Evidencia GA7-220501096-AA4-EV03

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

// Componente principal de la aplicación
function App() {
  return (
    <Router>
      <div className="App" style={styles.app}>
        
        {/* Barra de navegación simple */}
        <header style={styles.header}>
          <h1 style={styles.headerTitle}>🏥 HypnoElectronic - Frontend React</h1>
          <p style={styles.headerSubtitle}>Evidencia SENA: GA7-220501096-AA4-EV03</p>
        </header>

        {/* Sistema de enrutamiento */}
        <main style={styles.main}>
          <Routes>
            {/* Redirigir raíz a login */}
            <Route path="/" element={<Navigate to="/login" />} />
            
            {/* Ruta para login */}
            <Route path="/login" element={<Login />} />
            
            {/* Ruta para registro */}
            <Route path="/register" element={<Register />} />
            
            {/* Ruta para dashboard (protegida en una app real) */}
            <Route path="/dashboard" element={<Dashboard />} />
            
            {/* Ruta para logout (simulado) */}
            <Route path="/logout" element={<Navigate to="/login" />} />
            
            {/* Ruta 404 */}
            <Route path="*" element={
              <div style={styles.notFound}>
                <h2>404 - Página no encontrada</h2>
                <p>La página que buscas no existe.</p>
                <a href="/login" style={styles.homeLink}>Volver al inicio</a>
              </div>
            } />
          </Routes>
        </main>

        {/* Footer informativo */}
        <footer style={styles.footer}>
          <div style={styles.footerContent}>
            <div style={styles.footerSection}>
              <h4>📋 Evidencia SENA</h4>
              <p><strong>GA7-220501096-AA4-EV03</strong></p>
              <p>Componente frontend del proyecto formativo</p>
            </div>
            <div style={styles.footerSection}>
              <h4>🔗 Conexión Backend</h4>
              <p>Java Servlets + MySQL</p>
              <p>URL: http://localhost:8080/HypnoElectronic</p>
            </div>
            <div style={styles.footerSection}>
              <h4>👨‍💻 Autor</h4>
              <p><strong>Miguel Castro</strong></p>
              <p>Análisis y desarrollo de software</p>
              <p>SENA - 2025</p>
            </div>
            <div style={styles.footerSection}>
              <h4>📁 Repositorio</h4>
              <p>GitHub:</p>
              <p>
                <a 
                  href="https://github.com/miguelcasrod12-web/HypnoElectronic" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={styles.repoLink}
                >
                  github.com/miguelcasrod12-web/HypnoElectronic
                </a>
              </p>
            </div>
          </div>
          <div style={styles.footerBottom}>
            <p>© 2025 HypnoElectronic - Frontend React | Todos los derechos reservados | Evidencia académica SENA</p>
          </div>
        </footer>

      </div>
    </Router>
  );
}

// Estilos en línea para la aplicación
const styles = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#f8f9fa',
  },
  header: {
    background: 'linear-gradient(135deg, #2c3e50 0%, #4a6491 100%)',
    color: 'white',
    padding: '20px 40px',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  headerTitle: {
    margin: 0,
    fontSize: '32px',
    fontWeight: '600',
    letterSpacing: '0.5px',
  },
  headerSubtitle: {
    margin: '10px 0 0 0',
    opacity: 0.9,
    fontSize: '16px',
    fontWeight: '300',
  },
  main: {
    flex: 1,
    padding: '30px 20px',
    maxWidth: '1200px',
    width: '100%',
    margin: '0 auto',
    boxSizing: 'border-box',
  },
  notFound: {
    textAlign: 'center',
    padding: '60px 20px',
    background: 'white',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  homeLink: {
    display: 'inline-block',
    marginTop: '20px',
    padding: '10px 25px',
    background: '#007bff',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px',
    fontWeight: '600',
    transition: 'background 0.3s',
  },
  footer: {
    background: '#2c3e50',
    color: 'white',
    padding: '40px 20px 20px',
    marginTop: '40px',
  },
  footerContent: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    maxWidth: '1200px',
    margin: '0 auto',
    gap: '30px',
  },
  footerSection: {
    flex: '1',
    minWidth: '250px',
    marginBottom: '30px',
  },
  footerSectionH4: {
    margin: '0 0 15px 0',
    fontSize: '18px',
    color: '#4fc3f7',
    borderBottom: '2px solid #4fc3f7',
    paddingBottom: '5px',
    display: 'inline-block',
  },
  repoLink: {
    color: '#4fc3f7',
    textDecoration: 'none',
    fontSize: '14px',
    wordBreak: 'break-all',
  },
  repoLinkHover: {
    textDecoration: 'underline',
  },
  footerBottom: {
    textAlign: 'center',
    paddingTop: '20px',
    borderTop: '1px solid rgba(255,255,255,0.1)',
    marginTop: '20px',
    fontSize: '14px',
    color: '#b0bec5',
  },
};

// Nota: En una aplicación real, los estilos estarían en archivos CSS separados
// Se usan estilos en línea aquí para simplicidad y entrega única

export default App;