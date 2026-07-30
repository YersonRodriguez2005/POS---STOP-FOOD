import React, { useState } from 'react';
import { FaUserPlus } from 'react-icons/fa';

const ClientForm = ({ onAddClient }) => {
  const [nombre, setNombre] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre.trim()) {
      alert('Por favor ingresa el nombre del cliente');
      return;
    }
    onAddClient(nombre.trim());
    setNombre('');
  };

  return (
    /* Quitamos bg-white y shadow porque el App.jsx ya tiene el glass-panel. 
       Solo dejamos un padding generoso. */
    <div className="p-5 sm:p-6">
      
      {/* Encabezado con Icono destacado */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-brand-orange/10 rounded-xl text-brand-orange shadow-sm border border-brand-orange/20">
          <FaUserPlus className="text-lg" />
        </div>
        <div>
          <h2 className="text-xl font-extrabold text-brand-black">Nueva Cuenta</h2>
          <p className="text-xs text-brand-black/50 font-medium mt-0.5">Abre una mesa o pedido</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <label htmlFor="nombre" className="block text-sm font-bold text-brand-black/80 ml-1">
            Nombre del Cliente
          </label>
          {/* Estilo Soft UI para el Input */}
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej: Juan Pérez"
            className="w-full px-4 py-3 bg-white/50 border border-white/60 rounded-xl focus:bg-white focus:ring-4 focus:ring-brand-orange/15 focus:border-brand-orange outline-none transition-all duration-300 placeholder:text-brand-black/30 shadow-inner shadow-brand-black/5"
            autoComplete="off"
          />
        </div>
        
        {/* Botón con efecto Neumórfico/Glow */}
        <button
          type="submit"
          className="w-full bg-brand-orange hover:bg-[#e07700] text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-brand-orange/30 hover:shadow-brand-orange/40 active:scale-95 border border-white/20"
        >
          Crear Cuenta
        </button>
      </form>
    </div>
  );
};

export default ClientForm;