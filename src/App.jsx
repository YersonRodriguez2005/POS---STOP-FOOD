import React, { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateId } from './utils/helpers';
import ClientForm from './components/ClientForm';
import ClientList from './components/ClientList';
import AccountDetails from './components/AccountDetails';
import { FaHamburger } from 'react-icons/fa';

function App() {
  // Estado principal - guardado en localStorage
  const [cuentas, setCuentas] = useLocalStorage('cuentas', []);
  const [selectedClientId, setSelectedClientId] = useState(null);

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
    if (selectedClientId === clientId) {
      setSelectedClientId(null);
    }
    setCuentas(cuentas.filter(cuenta => cuenta.id !== clientId));
  };

  // ============ FUNCIONES PARA PRODUCTOS (RESTAURADAS) ============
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

  // ============ FUNCIONES PARA ABONOS (RESTAURADAS) ============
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

  // ============ RENDERIZADO (NUESTRA NUEVA UI) ============
  return (
    <div className="min-h-screen text-brand-black font-sans selection:bg-brand-orange selection:text-white">
      
      {/* Header Glassmórfico */}
      <header className="sticky top-0 z-50 glass-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 transition-all">
            
            <div className="flex items-center gap-4">
              {/* AQUÍ EL NUEVO LOGO: Icono vectorizado con estilo Glassmorfismo */}
              <div className="relative group p-3 glass-panel rounded-2xl bg-brand-orange/10 border-brand-orange/20 text-brand-orange hover:bg-brand-orange/20 hover:shadow-lg hover:shadow-brand-orange/20 transition-all duration-300">
                <FaHamburger className="text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-extrabold tracking-tight">
                    Restau<span className="text-brand-orange">rant</span>
                  </h1>
                  <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-orange bg-brand-orange/10 rounded-full border border-brand-orange/20">
                    Admin
                  </span>
                </div>
                <p className="text-xs font-medium text-brand-black/60">
                  Sistema de Cuentas y Caja
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col items-end mr-2">
                <span className="text-sm font-semibold">Panel de Control</span>
                <span className="text-xs font-medium text-emerald-600 flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  Sistema En Línea
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="max-w-7xl mx-auto px-4 py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {!selectedAccount ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 transition-all duration-300">
              <div className="glass-panel p-1">
                <ClientForm onAddClient={handleAddClient} />
              </div>
            </div>

            <div className="lg:col-span-8 transition-all duration-300">
              <div className="glass-panel p-1 h-full">
                <ClientList 
                  cuentas={cuentas}
                  selectedId={selectedClientId}
                  onSelectClient={handleSelectClient}
                  onDeleteClient={handleDeleteClient}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto animate-in zoom-in-95 duration-300">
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

      <footer className="mt-12 pb-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-brand-black/40 font-medium">
            Restaurant © 2026 • Diseñado con estilo para tu negocio.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;