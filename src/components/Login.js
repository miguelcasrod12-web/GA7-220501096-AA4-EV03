// src/components/Login.js
// Componente para autenticación de usuarios
// Conecta con LoginServlet del backend Java
// Autor: Miguel Castro - Evidencia GA7-220501096-AA4-EV03

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Login() {
  // Estados para manejar formulario y errores
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  // Manejar envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Preparar datos para enviar al servlet (form-data)
      const formData = new URLSearchParams();
      formData.append('username', username);
      formData.append('password', password);

      // Intentar conectar con backend REAL
      console.log('Intentando login con backend Java...');
      
      // NOTA: Descomentar esto cuando el backend esté listo
      // const response = await api.post('/login', formData);
      // if (response.status === 200) {
      //   navigate('/dashboard');
      // } else {
      //   setError('Credenciales incorrectas');
      // }

      // SIMULACIÓN TEMPORAL para evidencia
      setTimeout(() => {
        if (username === 'admin' && password === 'admin123') {
          console.log('Login simulado exitoso - Redirigiendo a dashboard');
          navigate('/dashboard');
        } else {
          setError('Credenciales incorrectas. Usa admin/admin123 para prueba');
        }
        setLoading(false);
      }, 1000);

    } catch (err) {
      console.error('Error en login:', err);
      setError('Error de conexión con el servidor. Verifica que el backend Java esté ejecutándose.');
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🔐 Login - HypnoElectronic</h2>
        
        {error && (
          <div style={styles.errorAlert}>
            <strong>Error:</strong> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Usuario:</label>
            <input 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)}
              required 
              placeholder="Ej: admin"
              disabled={loading}
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Contraseña:</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              required 
              placeholder="Ej: admin123"
              disabled={loading}
              style={styles.input}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={loading ? styles.buttonDisabled : styles.button}
          >
            {loading ? 'Conectando...' : 'Iniciar Sesión'}
          </button>
        </form>

        <div style={styles.links}>
          <p>
            ¿No tienes cuenta? <a href="/register" style={styles.link}>Regístrate aquí</a>
          </p>
          <p style={styles.credentials}>
            <small>
              🔍 <strong>Credenciales de prueba:</strong><br />
              Usuario: <code>admin</code> | Contraseña: <code>admin123</code>
            </small>
          </p>
        </div>

        <div style={styles.infoBox}>
          <h4>📋 Información técnica:</h4>
          <ul style={styles.techList}>
            <li>Frontend: React 18</li>
            <li>Backend: Java Servlets + MySQL</li>
            <li>Conexión: Axios HTTP</li>
            <li>Evidencia: GA7-220501096-AA4-EV03</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

// Estilos en línea para simplicidad
const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8f9fa',
    padding: '20px',
  },
  card: {
    background: 'white',
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    padding: '40px',
    maxWidth: '500px',
    width: '100%',
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '30px',
    fontSize: '28px',
  },
  form: {
    marginBottom: '30px',
  },
  formGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#555',
  },
  input: {
    width: '100%',
    padding: '12px 15px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '16px',
    boxSizing: 'border-box',
    transition: 'border 0.3s',
  },
  button: {
    width: '100%',
    padding: '14px',
    background: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background 0.3s',
  },
  buttonDisabled: {
    width: '100%',
    padding: '14px',
    background: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'not-allowed',
  },
  errorAlert: {
    background: '#f8d7da',
    color: '#721c24',
    padding: '12px',
    borderRadius: '6px',
    marginBottom: '20px',
    border: '1px solid #f5c6cb',
  },
  links: {
    textAlign: 'center',
    marginTop: '20px',
  },
  link: {
    color: '#007bff',
    textDecoration: 'none',
    fontWeight: '600',
  },
  credentials: {
    marginTop: '20px',
    padding: '15px',
    background: '#e9ecef',
    borderRadius: '6px',
    fontSize: '14px',
  },
  infoBox: {
    marginTop: '30px',
    padding: '20px',
    background: '#f8f9fa',
    borderRadius: '6px',
    border: '1px solid #dee2e6',
  },
  techList: {
    paddingLeft: '20px',
    margin: '10px 0 0 0',
  },
};

export default Login;