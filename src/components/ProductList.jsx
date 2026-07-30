import React, { useRef, useEffect, useState } from 'react';
import { FaTrash, FaReceipt, FaSearch } from 'react-icons/fa';
import { formatCurrency } from '../utils/helpers';

const ProductList = ({ productos, onDeleteProduct }) => {
  // Estado para el buscador
  const [searchTerm, setSearchTerm] = useState('');
  
  const listEndRef = useRef(null);
  const prevLengthRef = useRef(productos.length);

  // Efecto para el auto-scroll inteligente
  useEffect(() => {
    // Solo hace scroll si la lista original creció
    if (productos.length > prevLengthRef.current && listEndRef.current) {
      listEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    prevLengthRef.current = productos.length;
  }, [productos]);

  const handleDelete = (productoId) => {
    if (window.confirm('¿Eliminar este producto de la cuenta?')) {
      onDeleteProduct(productoId);
    }
  };

  // Filtrado de productos basado en la búsqueda
  const filteredProductos = productos.filter(producto => 
    producto.concepto.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Estado vacío: Cuando no hay ningún producto en la cuenta
  if (productos.length === 0) {
    return (
      <div className="p-10 flex flex-col items-center justify-center h-full opacity-60">
        <div className="p-4 bg-brand-black/5 rounded-full mb-3">
          <FaReceipt className="text-3xl text-brand-black/30" />
        </div>
        <p className="text-brand-black/60 font-semibold text-center">
          La cuenta está vacía
        </p>
      </div>
    );
  }

  return (
    <div className="p-5 flex flex-col h-full">
      
      {/* Cabecera y Buscador */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <h3 className="text-lg font-extrabold text-brand-black">
          Detalle de Consumo
        </h3>
        
        <div className="relative w-full sm:w-48">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-black/30 text-xs" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar producto..."
            className="w-full pl-8 pr-3 py-1.5 bg-white/50 border border-white/60 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange outline-none transition-all duration-300 text-xs shadow-inner shadow-brand-black/5"
          />
        </div>
      </div>
      
      {/* Contenedor de la tabla con scroll */}
      <div className="overflow-y-auto custom-scrollbar flex-1 pr-2 relative">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-white/90 backdrop-blur z-10">
            <tr>
              <th className="py-3 px-2 text-[10px] font-extrabold text-brand-black/50 uppercase tracking-wider border-b border-brand-black/10">Producto</th>
              <th className="py-3 px-2 text-[10px] font-extrabold text-brand-black/50 uppercase tracking-wider border-b border-brand-black/10 text-right">Precio</th>
              <th className="py-3 px-2 text-[10px] font-extrabold text-brand-black/50 uppercase tracking-wider border-b border-brand-black/10 text-center">Cant.</th>
              <th className="py-3 px-2 text-[10px] font-extrabold text-brand-black/50 uppercase tracking-wider border-b border-brand-black/10 text-right">Subtotal</th>
              <th className="py-3 px-2 border-b border-brand-black/10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-black/5">
            {/* Si hay búsqueda pero no hay resultados */}
            {filteredProductos.length === 0 ? (
              <tr>
                <td colSpan="5" className="py-8 text-center text-sm font-medium text-brand-black/40">
                  No se encontró "{searchTerm}"
                </td>
              </tr>
            ) : (
              /* Renderizado de los productos filtrados */
              filteredProductos.map((producto) => (
                <tr key={producto.id} className="hover:bg-white/40 transition-colors group">
                  <td className="py-3 px-2 text-sm font-bold text-brand-black/80">{producto.concepto}</td>
                  <td className="py-3 px-2 text-sm text-brand-black/60 text-right font-medium">{formatCurrency(producto.valorUnitario)}</td>
                  <td className="py-3 px-2 text-sm text-brand-black/60 text-center font-bold">x{producto.cantidad}</td>
                  <td className="py-3 px-2 text-sm font-extrabold text-brand-black text-right">{formatCurrency(producto.subtotal)}</td>
                  <td className="py-3 px-2 text-center w-10">
                    {/* Botón siempre visible en gris, se pone rojo al pasar el ratón */}
                    <button onClick={() => handleDelete(producto.id)} className="text-brand-black/40 hover:text-rose-500 hover:bg-rose-50 p-2 rounded-lg transition-all" title="Eliminar producto">
                      <FaTrash className="text-xs" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        
        {/* Ancla para el auto-scroll */}
        <div ref={listEndRef} />
      </div>
    </div>
  );
};

export default ProductList;