import React from 'react';
import { useState } from 'react';
import { FaStore } from 'react-icons/fa';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateId } from './utils/helpers';
import ClientForm from './components/ClientForm';
import ClientList from './components/ClientList';
import AccountDetails from './components/AccountDetails';
import logo from './assets/stop-food-blue.jpg';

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
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* Lado Izquierdo: Logo y Título */}
          <div className="flex items-center gap-5">
            <div className="relative group">
              {/* Efecto de brillo detrás del logo */}
              <div className="absolute -inset-1 bg-blue-100 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
              <img 
                src={logo} 
                alt="Stop Food Logo" 
                className="relative h-16 w-16 object-contain transition-transform duration-300 hover:scale-110"
              />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">
                  STOP <span className="text-blue-600">FOOD</span>
                </h1>
                <span className="px-2 py-0.5 text-xs font-semibold text-blue-700 bg-blue-50 rounded-full border border-blue-100">
                  Admin
                </span>
              </div>
              <p className="text-sm font-medium text-gray-500 italic">
                Sistema de Gestión de Cuentas
              </p>
            </div>
          </div>

          {/* Lado Derecho: Acciones Rápidas (Simuladas) */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end mr-2">
              <span className="text-sm font-bold text-gray-800">Panel de Control</span>
              <span className="text-xs text-green-500 flex items-center gap-1">
                <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse"></span>
                Servidor Activo
              </span>
            </div>
            
            <button className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-blue-50 transition-colors border border-gray-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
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
