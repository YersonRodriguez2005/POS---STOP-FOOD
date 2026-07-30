import React, { useState } from 'react';
import { FaUser, FaCheckCircle, FaClock, FaTrash, FaInbox, FaSearch } from 'react-icons/fa';
import { formatCurrency } from '../utils/helpers';

const ClientList = ({ cuentas, selectedId, onSelectClient, onDeleteClient }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const calcularTotales = (cuenta) => {
    const total = cuenta.productos.reduce((sum, prod) => sum + prod.subtotal, 0);
    const abonado = cuenta.abonos.reduce((sum, abono) => sum + abono.monto, 0);
    const saldo = total - abonado;
    const estado = saldo === 0 && total > 0 ? 'PAGADA' : 'ACTIVA';
    return { total, abonado, saldo, estado };
  };

  const handleDelete = (e, cuenta) => {
    e.stopPropagation();
    const { total, saldo } = calcularTotales(cuenta);
    let mensaje = `¿Estás seguro de eliminar la cuenta de "${cuenta.nombre}"?`;
    if (total > 0) {
      mensaje += `\n\nEsta cuenta tiene:\n- Total: ${formatCurrency(total)}\n- Saldo pendiente: ${formatCurrency(saldo)}\n- ${cuenta.productos.length} producto(s)`;
    }
    if (window.confirm(mensaje)) {
      onDeleteClient(cuenta.id);
    }
  };

  const filteredCuentas = cuentas.filter(cuenta =>
    cuenta.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (cuentas.length === 0) {
    return (
      <div className="p-10 flex flex-col items-center justify-center h-full opacity-60">
        <div className="p-4 bg-brand-black/5 rounded-full mb-4">
          <FaInbox className="text-4xl text-brand-black/30" />
        </div>
        <p className="text-brand-black/60 font-semibold text-center">
          No hay cuentas activas en este momento
        </p>
      </div>
    );
  }

  return (
    <div className="p-5 sm:p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-extrabold text-brand-black">
          Cuentas Registradas
        </h2>
        <div className="relative w-full sm:w-64">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-black/30" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar mesa o cliente..."
            className="w-full pl-9 pr-4 py-2 bg-white/50 border border-white/60 rounded-xl focus:bg-white focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange outline-none transition-all duration-300 text-sm shadow-inner shadow-brand-black/5"
          />
        </div>
        <span className="bg-brand-black/5 text-brand-black/70 px-3 py-1 rounded-full text-xs font-bold border border-brand-black/10">
          {cuentas.length} {cuentas.length === 1 ? 'Activa' : 'Activas'}
        </span>
      </div>
      <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar flex-1">
        {filteredCuentas.length === 0 ? (
          <p className="text-center text-brand-black/40 text-sm py-8 font-medium">
            No se encontraron cuentas con "{searchTerm}"
          </p>
        ) : (
          filteredCuentas.map((cuenta) => {
            const { total, saldo, estado } = calcularTotales(cuenta);
            const isSelected = cuenta.id === selectedId;
            return (
              <div
                key={cuenta.id}
                onClick={() => onSelectClient(cuenta.id)}
                className={`group relative p-4 rounded-2xl cursor-pointer transition-all duration-300 border backdrop-blur-sm ${
                  isSelected
                    ? 'bg-brand-orange/5 border-brand-orange/30 shadow-md shadow-brand-orange/5 scale-[1.01]'
                    : 'bg-white/40 border-white/60 hover:bg-white/70 hover:border-brand-orange/20 hover:shadow-sm'
                }`}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`p-3 rounded-full transition-colors duration-300 ${
                      isSelected
                        ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/30'
                        : 'bg-brand-black/5 text-brand-black/40 group-hover:text-brand-orange/70'
                    }`}>
                      <FaUser className="text-lg" />
                    </div>
                    <div>
                      <h3 className={`font-bold text-lg ${isSelected ? 'text-brand-black' : 'text-brand-black/80'}`}>
                        {cuenta.nombre}
                      </h3>
                      <div className="flex items-center gap-3 text-xs mt-1">
                        <p className="text-brand-black/60 font-medium">
                          Total: <span className="text-brand-black font-bold">{formatCurrency(total)}</span>
                        </p>
                        <span className="w-1 h-1 rounded-full bg-brand-black/20"></span>
                        <p className="text-brand-black/60 font-medium">
                          Saldo: <span className={`font-bold ${saldo > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
                            {formatCurrency(saldo)}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    {estado === 'PAGADA' ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] uppercase font-extrabold tracking-wide rounded-full border border-emerald-200">
                        <FaCheckCircle className="text-sm" /> Pagada
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-600 text-[10px] uppercase font-extrabold tracking-wide rounded-full border border-amber-200">
                        <FaClock className="text-sm" /> Activa
                      </span>
                    )}
                    <button
                      onClick={(e) => handleDelete(e, cuenta)}
                      className="p-2 text-brand-black/30 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all duration-200 border border-transparent hover:border-rose-100"
                      title="Eliminar cuenta"
                    >
                      <FaTrash className="text-sm" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ClientList;
