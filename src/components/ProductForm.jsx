import React from 'react';
import { useState } from 'react';
import { FaPlus, FaShoppingCart } from 'react-icons/fa';

const ProductForm = ({ onAddProduct }) => {
  const [concepto, setConcepto] = useState('');
  const [valorUnitario, setValorUnitario] = useState('');
  const [cantidad, setCantidad] = useState('1');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validaciones
    if (!concepto.trim()) {
      alert('Por favor ingresa el nombre del producto');
      return;
    }
    
    if (!valorUnitario || parseFloat(valorUnitario) <= 0) {
      alert('Por favor ingresa un valor unitario válido');
      return;
    }
    
    if (!cantidad || parseInt(cantidad) <= 0) {
      alert('Por favor ingresa una cantidad válida');
      return;
    }

    // Crear el producto
    const producto = {
      concepto: concepto.trim(),
      valorUnitario: parseFloat(valorUnitario),
      cantidad: parseInt(cantidad),
    };

    onAddProduct(producto);
    
    // Limpiar formulario
    setConcepto('');
    setValorUnitario('');
    setCantidad('1');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
        <FaShoppingCart className="text-green-600" />
        Agregar Producto
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="concepto" className="block text-sm font-medium text-gray-700 mb-1">
            Producto / Concepto
          </label>
          <input
            type="text"
            id="concepto"
            value={concepto}
            onChange={(e) => setConcepto(e.target.value)}
            placeholder="Ej: Arroz, Aceite, etc."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="valorUnitario" className="block text-sm font-medium text-gray-700 mb-1">
              Valor Unitario
            </label>
            <input
              type="number"
              id="valorUnitario"
              value={valorUnitario}
              onChange={(e) => setValorUnitario(e.target.value)}
              placeholder="0"
              min="0"
              step="any"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
            />
          </div>
          
          <div>
            <label htmlFor="cantidad" className="block text-sm font-medium text-gray-700 mb-1">
              Cantidad
            </label>
            <input
              type="number"
              id="cantidad"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
              placeholder="1"
              min="1"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
            />
          </div>
        </div>
        
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 flex items-center justify-center gap-2"
        >
          <FaPlus />
          Agregar Producto
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
