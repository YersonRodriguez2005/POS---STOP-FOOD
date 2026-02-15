import React from 'react';
import { useState } from 'react';
import { FaStore } from 'react-icons/fa';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateId } from './utils/helpers';
import ClientForm from './components/ClientForm';
import ClientList from './components/ClientList';
import AccountDetails from './components/AccountDetails';

function App() {
  // Estado principal - guardado en localStorage
  const [cuentas, setCuentas] = useLocalStorage('cuentas', []);
  
  // Estado para la cuenta seleccionada
  const [selectedClientId, setSelectedClientId] = useState(null);

  // Obtener cuenta seleccionada
  const selectedAccount = cuentas.find(c => c.id === selectedClientId);

  // ============ FUNCIONES PARA CLIENTES ============
  
  const handleAddClient = (nombre) => {
    const nuevaCuenta = {
      id: generateId(),
      nombre,
      productos: [],
      abonos: []
    };
    
    setCuentas([...cuentas, nuevaCuenta]);
  };

  const handleSelectClient = (clientId) => {
    setSelectedClientId(clientId);
  };

  const handleBack = () => {
    setSelectedClientId(null);
  };

  const handleDeleteClient = (clientId) => {
    // Si la cuenta que se está eliminando está seleccionada, volver a la lista
    if (selectedClientId === clientId) {
      setSelectedClientId(null);
    }
    
    // Eliminar la cuenta del array
    setCuentas(cuentas.filter(cuenta => cuenta.id !== clientId));
  };

  // ============ FUNCIONES PARA PRODUCTOS ============

  const handleAddProduct = (producto) => {
    const nuevoProducto = {
      id: generateId(),
      ...producto,
      subtotal: producto.valorUnitario * producto.cantidad
    };

    setCuentas(cuentas.map(cuenta => 
      cuenta.id === selectedClientId
        ? { ...cuenta, productos: [...cuenta.productos, nuevoProducto] }
        : cuenta
    ));
  };

  const handleDeleteProduct = (productoId) => {
    setCuentas(cuentas.map(cuenta => 
      cuenta.id === selectedClientId
        ? { ...cuenta, productos: cuenta.productos.filter(p => p.id !== productoId) }
        : cuenta
    ));
  };

  // ============ FUNCIONES PARA ABONOS ============

  const handleAddPayment = (monto) => {
    const nuevoAbono = {
      id: generateId(),
      monto,
      fecha: Date.now()
    };

    setCuentas(cuentas.map(cuenta => 
      cuenta.id === selectedClientId
        ? { ...cuenta, abonos: [...cuenta.abonos, nuevoAbono] }
        : cuenta
    ));
  };

  const handleDeletePayment = (abonoId) => {
    setCuentas(cuentas.map(cuenta => 
      cuenta.id === selectedClientId
        ? { ...cuenta, abonos: cuenta.abonos.filter(a => a.id !== abonoId) }
        : cuenta
    ));
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <FaStore className="text-3xl text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Sistema de Cuentas
              </h1>
              <p className="text-gray-600">Gestión de cuentas de clientes</p>
            </div>
          </div>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {!selectedAccount ? (
          // Vista de lista de clientes
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Columna izquierda - Formulario */}
            <div className="lg:col-span-1">
              <ClientForm onAddClient={handleAddClient} />
            </div>

            {/* Columna derecha - Lista de clientes */}
            <div className="lg:col-span-2">
              <ClientList 
                cuentas={cuentas}
                selectedId={selectedClientId}
                onSelectClient={handleSelectClient}
                onDeleteClient={handleDeleteClient}
              />
            </div>
          </div>
        ) : (
          // Vista de detalle de cuenta
          <div className="max-w-5xl mx-auto">
            <AccountDetails
              cuenta={selectedAccount}
              onBack={handleBack}
              onAddProduct={handleAddProduct}
              onDeleteProduct={handleDeleteProduct}
              onAddPayment={handleAddPayment}
              onDeletePayment={handleDeletePayment}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-gray-600">
          <p>Sistema de Cuentas - Tienda © 2026</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
