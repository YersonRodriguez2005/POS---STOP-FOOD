import React, { useState } from 'react';
import { FaPlus, FaHamburger } from 'react-icons/fa';

const ProductForm = ({ onAddProduct }) => {
  const [concepto, setConcepto] = useState('');
  const [cantidad, setCantidad] = useState('1');
  const [valorUnitarioDisplay, setValorUnitarioDisplay] = useState(''); // Lo que ve el usuario (ej: 15.000)
  const [valorUnitarioReal, setValorUnitarioReal] = useState('');

  // Función mágica para formatear
  const handleCurrencyChange = (e) => {
    // 1. Quitar todo lo que no sea número
    const rawValue = e.target.value.replace(/\D/g, '');
    
    if (rawValue) {
      // 2. Guardar el valor real puro
      setValorUnitarioReal(rawValue);
      // 3. Dar formato con puntos locales (Colombia usa puntos para miles)
      const formattedValue = new Intl.NumberFormat('es-CO').format(parseInt(rawValue));
      setValorUnitarioDisplay(formattedValue);
    } else {
      setValorUnitarioReal('');
      setValorUnitarioDisplay('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!concepto.trim() || !valorUnitarioReal || parseFloat(valorUnitarioReal) <= 0 || !cantidad || parseInt(cantidad) <= 0) {
      alert('Por favor verifica que todos los campos sean válidos');
      return;
    }

    onAddProduct({
      concepto: concepto.trim(),
      valorUnitario: parseFloat(valorUnitarioReal),
      cantidad: parseInt(cantidad),
    });
    
    setConcepto('');
    setValorUnitarioDisplay('');
    setValorUnitarioReal('');
    setCantidad('1');
  };

  return (
    <div className="p-5">
      <h3 className="text-lg font-extrabold text-brand-black mb-5 flex items-center gap-2">
        <div className="p-2 bg-brand-black/5 rounded-lg text-brand-black/70">
          <FaHamburger className="text-sm" />
        </div>
        Añadir Producto
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-brand-black/70 mb-1.5 ml-1 uppercase tracking-wide">
            Concepto
          </label>
          <input
            type="text"
            value={concepto}
            onChange={(e) => setConcepto(e.target.value)}
            placeholder="Ej: Hamburguesa Sencilla"
            className="w-full px-4 py-2.5 bg-white/60 border border-white/80 rounded-xl focus:bg-white focus:ring-4 focus:ring-brand-orange/15 focus:border-brand-orange outline-none transition-all duration-300 placeholder:text-brand-black/30 shadow-inner shadow-brand-black/5"
            autoComplete="off"
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-brand-black/70 mb-1.5 ml-1 uppercase tracking-wide">
              Precio Unit.
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-black/40 font-bold">$</span>
              {/* Cambiamos a type text */}
              <input
                type="text" 
                value={valorUnitarioDisplay}
                onChange={handleCurrencyChange}
                placeholder="0"
                className="w-full pl-7 pr-4 py-2.5 bg-white/60 border border-white/80 rounded-xl focus:bg-white focus:ring-4 focus:ring-brand-orange/15 focus:border-brand-orange outline-none transition-all duration-300 placeholder:text-brand-black/30 shadow-inner shadow-brand-black/5"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-brand-black/70 mb-1.5 ml-1 uppercase tracking-wide">
              Cant.
            </label>
            <input
              type="number"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
              min="1"
              className="w-full px-4 py-2.5 bg-white/60 border border-white/80 rounded-xl focus:bg-white focus:ring-4 focus:ring-brand-orange/15 focus:border-brand-orange outline-none transition-all duration-300 shadow-inner shadow-brand-black/5 text-center"
            />
          </div>
        </div>
        
        <button
          type="submit"
          className="w-full bg-brand-black hover:bg-gray-800 text-brand-bone font-bold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-brand-black/20 active:scale-95 border border-white/10 mt-2"
        >
          <FaPlus className="text-xs" />
          Añadir a la cuenta
        </button>
      </form>
    </div>
  );
};

export default ProductForm;