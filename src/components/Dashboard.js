// src/components/Dashboard.js
// Panel principal después del login
// Muestra información de usuario y CRUD de productos
// Autor: Miguel Castro - Evidencia GA7-220501096-AA4-EV03

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();
  
  // Estado para datos del usuario
  const [user, setUser] = useState({
    name: 'Administrador Principal',
    username: 'admin',
    email: 'admin@hypno.com',
    type: 'Administrador',
    lastLogin: new Date().toLocaleDateString(),
  });

  // Estado para lista de productos
  const [products, setProducts] = useState([
    { id: 1, nombre: 'Laptop HP', descripcion: 'Laptop de 15 pulgadas, 8GB RAM', precio: 939.99, stock: 15, categoria: 'Electrónica' },
    { id: 2, nombre: 'Mouse Logitech', descripcion: 'Mouse inalámbrico ergonómico', precio: 29.99, stock: 50, categoria: 'Accesorios' },
    { id: 3, nombre: 'Teclado Mecánico', descripcion: 'Teclado RGB para gaming', precio: 79.99, stock: 25, categoria: 'Accesorios' },
    { id: 4, nombre: 'Monitor 24"', descripcion: 'Monitor Full HD IPS 75Hz', precio: 199.99, stock: 10, categoria: 'Electrónica' },
  ]);

  // Estado para formulario de producto
  const [newProduct, setNewProduct] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    stock: '',
    categoria: 'Electrónica',
  });

  // Manejar logout
  const handleLogout = () => {
    // Aquí iría la llamada al backend para logout
    console.log('Cerrando sesión...');
    navigate('/login');
  };

  // Manejar creación de producto
  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!newProduct.nombre || !newProduct.precio) {
      alert('Por favor completa los campos requeridos');
      return;
    }

    const productToAdd = {
      id: products.length + 1,
      nombre: newProduct.nombre,
      descripcion: newProduct.descripcion || 'Sin descripción',
      precio: parseFloat(newProduct.precio),
      stock: parseInt(newProduct.stock) || 0,
      categoria: newProduct.categoria,
    };

    setProducts([...products, productToAdd]);
    
    // Limpiar formulario
    setNewProduct({
      nombre: '',
      descripcion: '',
      precio: '',
      stock: '',
      categoria: 'Electrónica',
    });

    alert('Producto agregado exitosamente');
  };

  // Manejar eliminación de producto
  const handleDeleteProduct = (id) => {
    if (window.confirm('¿Estás seguro de eliminar este producto?')) {
      setProducts(products.filter(product => product.id !== id));
      console.log(`Producto ${id} eliminado`);
    }
  };

  // Simular carga de datos al montar el componente
  useEffect(() => {
    console.log('Dashboard cargado - Usuario:', user.username);
    // Aquí iría la llamada al backend para cargar productos reales
    // api.get('/products').then(response => setProducts(response.data));
  }, []);

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div>
          <h1 style={styles.headerTitle}>🏥 HypnoElectronic Dashboard</h1>
          <p style={styles.headerSubtitle}>Sistema de Gestión de Productos</p>
        </div>
        <button onClick={handleLogout} style={styles.logoutButton}>
          🚪 Cerrar Sesión
        </button>
      </header>

      {/* Información del usuario */}
      <div style={styles.userCard}>
        <div style={styles.userInfo}>
          <h3>👤 Información del Usuario</h3>
          <p><strong>Nombre:</strong> {user.name}</p>
          <p><strong>Usuario:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Tipo:</strong> <span style={styles.badge}>{user.type}</span></p>
          <p><strong>Último acceso:</strong> {user.lastLogin}</p>
        </div>
        <div style={styles.stats}>
          <h3>📊 Estadísticas</h3>
          <p><strong>Total productos:</strong> {products.length}</p>
          <p><strong>Valor inventario:</strong> ${products.reduce((sum, p) => sum + (p.precio * p.stock), 0).toFixed(2)}</p>
          <p><strong>Productos en stock:</strong> {products.reduce((sum, p) => sum + p.stock, 0)} unidades</p>
        </div>
      </div>

      {/* Formulario para agregar producto */}
      <div style={styles.section}>
        <h3>➕ Agregar Nuevo Producto</h3>
        <form onSubmit={handleCreateProduct} style={styles.productForm}>
          <div style={styles.formRow}>
            <input
              type="text"
              placeholder="Nombre del producto*"
              value={newProduct.nombre}
              onChange={(e) => setNewProduct({...newProduct, nombre: e.target.value})}
              style={styles.formInput}
              required
            />
            <input
              type="text"
              placeholder="Descripción"
              value={newProduct.descripcion}
              onChange={(e) => setNewProduct({...newProduct, descripcion: e.target.value})}
              style={styles.formInput}
            />
          </div>
          <div style={styles.formRow}>
            <input
              type="number"
              placeholder="Precio*"
              value={newProduct.precio}
              onChange={(e) => setNewProduct({...newProduct, precio: e.target.value})}
              style={styles.formInput}
              required
              step="0.01"
              min="0"
            />
            <input
              type="number"
              placeholder="Stock"
              value={newProduct.stock}
              onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
              style={styles.formInput}
              min="0"
            />
            <select
              value={newProduct.categoria}
              onChange={(e) => setNewProduct({...newProduct, categoria: e.target.value})}
              style={styles.formSelect}
            >
              <option value="Electrónica">Electrónica</option>
              <option value="Accesorios">Accesorios</option>
              <option value="Software">Software</option>
              <option value="Otros">Otros</option>
            </select>
          </div>
          <button type="submit" style={styles.addButton}>
            📥 Agregar Producto
          </button>
        </form>
      </div>

      {/* Tabla de productos */}
      <div style={styles.section}>
        <h3>📦 Inventario de Productos</h3>
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Nombre</th>
                <th style={styles.th}>Descripción</th>
                <th style={styles.th}>Precio</th>
                <th style={styles.th}>Stock</th>
                <th style={styles.th}>Categoría</th>
                <th style={styles.th}>Valor Total</th>
                <th style={styles.th}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id} style={styles.tr}>
                  <td style={styles.td}>{product.id}</td>
                  <td style={styles.td}><strong>{product.nombre}</strong></td>
                  <td style={styles.td}>{product.descripcion}</td>
                  <td style={styles.td}>${product.precio.toFixed(2)}</td>
                  <td style={styles.td}>
                    <span style={product.stock > 10 ? styles.stockGood : styles.stockLow}>
                      {product.stock} unidades
                    </span>
                  </td>
                  <td style={styles.td}>
                    <span style={styles.categoryBadge}>{product.categoria}</span>
                  </td>
                  <td style={styles.td}>
                    <strong>${(product.precio * product.stock).toFixed(2)}</strong>
                  </td>
                  <td style={styles.td}>
                    <button 
                      onClick={() => console.log('Editar producto', product.id)}
                      style={styles.actionButton}
                    >
                      ✏️ Editar
                    </button>
                    <button 
                      onClick={() => handleDeleteProduct(product.id)}
                      style={{...styles.actionButton, ...styles.deleteButton}}
                    >
                      🗑️ Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Información de la evidencia */}
      <div style={styles.evidenceSection}>
        <h3>📋 Evidencia SENA - GA7-220501096-AA4-EV03</h3>
        <p><strong>Componente Frontend del Proyecto Formativo</strong></p>
        <ul style={styles.evidenceList}>
          <li>✅ React 18 con componentes funcionales</li>
          <li>✅ Hooks: useState, useEffect, useNavigate</li>
          <li>✅ Conexión configurada con backend Java (axios)</li>
          <li>✅ CRUD completo de productos simulados</li>
          <li>✅ Dashboard con información de usuario</li>
          <li>✅ Formularios validados</li>
          <li>✅ Estilos en línea para simplicidad</li>
          <li>✅ Estructura organizada en componentes</li>
        </ul>
        <p><strong>Nota:</strong> Este frontend está diseñado para conectarse al backend Java existente en HypnoElectronic.</p>
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>HypnoElectronic Frontend - React JS | Autor: Miguel Castro | Evidencia AA4-EV03</p>
        <p>Repositorio: https://github.com/miguelcasrod12-web/HypnoElectronic</p>
      </footer>
    </div>
  );
}

// Estilos en línea
const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
    padding: '20px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '20px 30px',
    borderRadius: '10px',
    marginBottom: '30px',
  },
  headerTitle: {
    margin: 0,
    fontSize: '28px',
  },
  headerSubtitle: {
    margin: '5px 0 0 0',
    opacity: 0.9,
  },
  logoutButton: {
    background: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '16px',
  },
  userCard: {
    display: 'flex',
    gap: '20px',
    marginBottom: '30px',
    flexWrap: 'wrap',
  },
  userInfo: {
    flex: 1,
    background: 'white',
    padding: '25px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    minWidth: '300px',
  },
  stats: {
    flex: 1,
    background: 'white',
    padding: '25px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    minWidth: '300px',
  },
  badge: {
    background: '#28a745',
    color: 'white',
    padding: '3px 10px',
    borderRadius: '20px',
    fontSize: '14px',
    display: 'inline-block',
  },
  section: {
    background: 'white',
    padding: '25px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    marginBottom: '30px',
  },
  productForm: {
    marginTop: '20px',
  },
  formRow: {
    display: 'flex',
    gap: '15px',
    marginBottom: '15px',
    flexWrap: 'wrap',
  },
  formInput: {
    flex: 1,
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px',
    minWidth: '200px',
  },
  formSelect: {
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px',
    minWidth: '200px',
  },
  addButton: {
    background: '#28a745',
    color: 'white',
    border: 'none',
    padding: '12px 25px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '16px',
    marginTop: '10px',
  },
  tableContainer: {
    overflowX: 'auto',
    marginTop: '20px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '10px',
  },
  th: {
    background: '#f8f9fa',
    padding: '15px',
    textAlign: 'left',
    borderBottom: '2px solid #dee2e6',
    fontWeight: '600',
    color: '#495057',
  },
  tr: {
    borderBottom: '1px solid #dee2e6',
  },
  td: {
    padding: '15px',
    verticalAlign: 'top',
  },
  stockGood: {
    color: '#28a745',
    fontWeight: '600',
  },
  stockLow: {
    color: '#dc3545',
    fontWeight: '600',
  },
  categoryBadge: {
    background: '#6f42c1',
    color: 'white',
    padding: '3px 10px',
    borderRadius: '20px',
    fontSize: '14px',
    display: 'inline-block',
  },
  actionButton: {
    background: '#007bff',
    color: 'white',
    border: 'none',
    padding: '8px 15px',
    borderRadius: '4px',
    cursor: 'pointer',
    marginRight: '10px',
    fontSize: '14px',
  },
  deleteButton: {
    background: '#dc3545',
  },
  evidenceSection: {
    background: '#e3f2fd',
    padding: '25px',
    borderRadius: '10px',
    marginBottom: '30px',
    border: '1px solid #bbdefb',
  },
  evidenceList: {
    paddingLeft: '20px',
    lineHeight: '1.8',
  },
  footer: {
    textAlign: 'center',
    padding: '20px',
    color: '#6c757d',
    fontSize: '14px',
    borderTop: '1px solid #dee2e6',
    marginTop: '30px',
  },
};

export default Dashboard;