import React from 'react';
import { FaCheckCircle, FaClock, FaShoppingCart, FaMoneyBillWave, FaWallet } from 'react-icons/fa';
import { formatCurrency } from '../utils/helpers';

const SummaryCard = ({ cuenta }) => {
  // Calcular totales
  const total = cuenta.productos.reduce((sum, prod) => sum + prod.subtotal, 0);
  const abonado = cuenta.abonos.reduce((sum, abono) => sum + abono.monto, 0);
  const saldo = total - abonado;
  const estado = saldo === 0 ? 'PAGADA' : 'ACTIVA';

  return (
    <div className="bg-linear-to-br from-blue-600 to-blue-700 rounded-lg shadow-lg p-6 text-white mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">{cuenta.nombre}</h2>
        {estado === 'PAGADA' ? (
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 text-white text-sm font-semibold rounded-full">
            <FaCheckCircle />
            PAGADA
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500 text-white text-sm font-semibold rounded-full">
            <FaClock />
            ACTIVA
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Consumido */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center gap-2 text-blue-100 mb-2">
            <FaShoppingCart />
            <span className="text-sm font-medium">Total Consumido</span>
          </div>
          <p className="text-2xl font-bold">{formatCurrency(total)}</p>
        </div>

        {/* Total Abonado */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center gap-2 text-blue-100 mb-2">
            <FaMoneyBillWave />
            <span className="text-sm font-medium">Total Abonado</span>
          </div>
          <p className="text-2xl font-bold">{formatCurrency(abonado)}</p>
        </div>

        {/* Saldo Pendiente */}
        <div className={`rounded-lg p-4 ${saldo > 0 ? 'bg-red-500/20 border-2 border-red-300' : 'bg-green-500/20 border-2 border-green-300'}`}>
          <div className="flex items-center gap-2 text-white mb-2">
            <FaWallet />
            <span className="text-sm font-medium">Saldo Pendiente</span>
          </div>
          <p className={`text-2xl font-bold ${saldo > 0 ? 'text-red-100' : 'text-green-100'}`}>
            {formatCurrency(saldo)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
