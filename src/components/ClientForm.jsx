import React from 'react';
import { useState } from 'react';
import { FaUserPlus } from 'react-icons/fa';

const ClientForm = ({ onAddClient }) => {
  const [nombre, setNombre] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validar que el nombre no esté vacío
    if (!nombre.trim()) {
      alert('Por favor ingresa el nombre del cliente');
      return;
    }

    // Agregar el cliente
    onAddClient(nombre.trim());
    
    // Limpiar el formulario
    setNombre('');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <FaUserPlus className="text-blue-600" />
        Crear Nueva Cuenta
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">
            Nombre del Cliente
          </label>
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej: Juan Pérez"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
          />
        </div>
        
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 flex items-center justify-center gap-2"
        >
          <FaUserPlus />
          Crear Cuenta
        </button>
      </form>
    </div>
  );
};

export default ClientForm;
