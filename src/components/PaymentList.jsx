import React, { useRef, useEffect } from 'react';
import { FaTrash, FaCalendarAlt, FaReceipt } from 'react-icons/fa';
import { formatCurrency, formatDate } from '../utils/helpers';

const PaymentList = ({ abonos, onDeletePayment }) => {
  const listEndRef = useRef(null);

  // Guardamos la longitud inicial de la lista
  const prevLengthRef = useRef(abonos.length);

  useEffect(() => {
    // Solo hacemos scroll si la cantidad de abonos aumentó
    if (abonos.length > prevLengthRef.current && listEndRef.current) {
      listEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }

    // Actualizamos la referencia para el próximo ciclo
    prevLengthRef.current = abonos.length;
  }, [abonos]);

  const handleDelete = (abonoId) => {
    if (window.confirm('¿Eliminar este registro de pago?')) {
      onDeletePayment(abonoId);
    }
  };

  if (abonos.length === 0) {
    return (
      <div className="p-10 flex flex-col items-center justify-center h-full opacity-60">
        <div className="p-4 bg-brand-black/5 rounded-full mb-3">
          <FaReceipt className="text-3xl text-brand-black/30" />
        </div>
        <p className="text-brand-black/60 font-semibold text-center">
          No hay abonos registrados
        </p>
      </div>
    );
  }

  return (
    <div className="p-5 flex flex-col h-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-extrabold text-brand-black">Historial de Pagos</h3>
        <span className="bg-emerald-500/10 text-emerald-600 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide border border-emerald-500/20">
          {abonos.length} {abonos.length === 1 ? 'Registro' : 'Registros'}
        </span>
      </div>

      <div className="space-y-3 overflow-y-auto custom-scrollbar flex-1 pr-1">
        {abonos.map((abono) => (
          <div
            key={abono.id}
            className="group flex items-center justify-between p-4 bg-white/40 hover:bg-white/60 border border-white/60 hover:border-emerald-500/20 rounded-2xl transition-all duration-300"
          >
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-10 bg-emerald-400 rounded-full"></div>

              <div>
                <p className="text-lg font-extrabold text-brand-black leading-none">
                  {formatCurrency(abono.monto)}
                </p>
                <p className="text-xs text-brand-black/50 font-bold flex items-center gap-1.5 mt-1.5 uppercase tracking-wide">
                  <FaCalendarAlt className="text-[10px]" />
                  {formatDate(abono.fecha)}
                </p>
              </div>
            </div>

            <button
              onClick={() => handleDelete(abono.id)}
              className="text-brand-black/40 hover:text-rose-500 hover:bg-rose-50 p-2.5 rounded-xl transition-all"
              title="Eliminar abono"
            >
              <FaTrash className="text-xs" />
            </button>
          </div>
        ))}
        <div ref={listEndRef} />
      </div>
    </div>
  );
};

export default PaymentList;