import React from 'react';
import { FaTrash } from 'react-icons/fa';
import { formatCurrency } from '../utils/helpers';

const ProductList = ({ productos, onDeleteProduct }) => {
  const handleDelete = (productoId) => {
    if (window.confirm('¿Estás seguro de eliminar este producto?')) {
      onDeleteProduct(productoId);
    }
  };

  if (productos.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Productos</h3>
        <p className="text-gray-500 text-center py-8">
          No hay productos registrados
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">
        Productos ({productos.length})
      </h3>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">Producto</th>
              <th className="text-right py-3 px-2 text-sm font-semibold text-gray-700">Precio</th>
              <th className="text-center py-3 px-2 text-sm font-semibold text-gray-700">Cant.</th>
              <th className="text-right py-3 px-2 text-sm font-semibold text-gray-700">Subtotal</th>
              <th className="text-center py-3 px-2 text-sm font-semibold text-gray-700">Acción</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto, index) => (
              <tr key={producto.id} className={`border-b border-gray-100 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                <td className="py-3 px-2 text-sm text-gray-800">{producto.concepto}</td>
                <td className="py-3 px-2 text-sm text-gray-600 text-right">
                  {formatCurrency(producto.valorUnitario)}
                </td>
                <td className="py-3 px-2 text-sm text-gray-600 text-center">
                  {producto.cantidad}
                </td>
                <td className="py-3 px-2 text-sm font-semibold text-gray-800 text-right">
                  {formatCurrency(producto.subtotal)}
                </td>
                <td className="py-3 px-2 text-center">
                  <button
                    onClick={() => handleDelete(producto.id)}
                    className="text-red-600 hover:text-red-800 transition p-2 hover:bg-red-50 rounded"
                    title="Eliminar producto"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductList;
