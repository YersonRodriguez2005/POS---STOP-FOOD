import React from 'react';
import { FaTrash, FaCalendarAlt } from 'react-icons/fa';
import { formatCurrency, formatDate } from '../utils/helpers';

const PaymentList = ({ abonos, onDeletePayment }) => {
  const handleDelete = (abonoId) => {
    if (window.confirm('¿Estás seguro de eliminar este abono?')) {
      onDeletePayment(abonoId);
    }
  };

  if (abonos.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Abonos</h3>
        <p className="text-gray-500 text-center py-8">
          No hay abonos registrados
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">
        Abonos ({abonos.length})
      </h3>
      
      <div className="space-y-3">
        {abonos.map((abono) => (
          <div
            key={abono.id}
            className="flex items-center justify-between p-4 bg-purple-50 border border-purple-200 rounded-lg"
          >
            <div className="flex-1">
              <p className="text-lg font-semibold text-gray-800">
                {formatCurrency(abono.monto)}
              </p>
              <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                <FaCalendarAlt className="text-xs" />
                {formatDate(abono.fecha)}
              </p>
            </div>
            
            <button
              onClick={() => handleDelete(abono.id)}
              className="text-red-600 hover:text-red-800 transition p-2 hover:bg-red-50 rounded"
              title="Eliminar abono"
            >
              <FaTrash />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentList;
