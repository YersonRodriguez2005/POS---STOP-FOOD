import React from 'react';
import { FaCheckCircle, FaClock, FaShoppingCart, FaMoneyBillWave, FaWallet } from 'react-icons/fa';
import { formatCurrency } from '../utils/helpers';

const SummaryCard = ({ cuenta }) => {
  const total = cuenta.productos.reduce((sum, prod) => sum + prod.subtotal, 0);
  const abonado = cuenta.abonos.reduce((sum, abono) => sum + abono.monto, 0);
  const saldo = total - abonado;
  const estado = saldo === 0 && total > 0 ? 'PAGADA' : 'ACTIVA';

  return (
    <div className="relative bg-brand-black rounded-3xl shadow-xl overflow-hidden p-6 sm:p-8">
      {/* Efectos decorativos de fondo (Glow) */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Cabecera de la Tarjeta */}
      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-brand-bone/60 text-sm font-semibold uppercase tracking-wider mb-1">
            Resumen de Cuenta
          </p>
          <h2 className="text-3xl font-extrabold text-brand-bone">{cuenta.nombre}</h2>
        </div>
        
        {estado === 'PAGADA' ? (
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-sm font-extrabold uppercase tracking-widest rounded-full shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <FaCheckCircle />
            Pagada
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-brand-orange/10 text-brand-orange border border-brand-orange/20 text-sm font-extrabold uppercase tracking-widest rounded-full shadow-[0_0_15px_rgba(251,133,0,0.2)]">
            <FaClock />
            Activa
          </span>
        )}
      </div>

      {/* Grid de Totales */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        
        {/* Total Consumido */}
        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10">
          <div className="flex items-center gap-2 text-brand-bone/50 mb-3">
            <FaShoppingCart className="text-lg" />
            <span className="text-sm font-bold tracking-wide">Total Consumido</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-brand-bone">{formatCurrency(total)}</p>
        </div>

        {/* Total Abonado */}
        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10">
          <div className="flex items-center gap-2 text-brand-bone/50 mb-3">
            <FaMoneyBillWave className="text-lg text-emerald-400/80" />
            <span className="text-sm font-bold tracking-wide">Total Abonado</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-brand-bone">{formatCurrency(abonado)}</p>
        </div>

        {/* Saldo Pendiente */}
        <div className={`backdrop-blur-md rounded-2xl p-5 border ${
          saldo > 0 ? 'bg-rose-500/10 border-rose-500/30 shadow-[0_0_20px_rgba(244,63,94,0.1)]' : 'bg-emerald-500/10 border-emerald-500/30'
        }`}>
          <div className="flex items-center gap-2 mb-3">
            <FaWallet className={`text-lg ${saldo > 0 ? 'text-rose-400' : 'text-emerald-400'}`} />
            <span className={`text-sm font-bold tracking-wide ${saldo > 0 ? 'text-rose-400/80' : 'text-emerald-400/80'}`}>
              Saldo Pendiente
            </span>
          </div>
          <p className={`text-2xl sm:text-3xl font-extrabold ${saldo > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
            {formatCurrency(saldo)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;