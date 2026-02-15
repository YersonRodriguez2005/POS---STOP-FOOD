import React from 'react';
import { FaUser, FaCheckCircle, FaClock, FaTrash } from 'react-icons/fa';
import { formatCurrency } from '../utils/helpers';

const ClientList = ({ cuentas, selectedId, onSelectClient, onDeleteClient }) => {
  // Calcular totales de cada cuenta
  const calcularTotales = (cuenta) => {
    const total = cuenta.productos.reduce((sum, prod) => sum + prod.subtotal, 0);
    const abonado = cuenta.abonos.reduce((sum, abono) => sum + abono.monto, 0);
    const saldo = total - abonado;
    const estado = saldo === 0 ? 'PAGADA' : 'ACTIVA';
    
    return { total, abonado, saldo, estado };
  };

  // Manejar eliminación de cliente
  const handleDelete = (e, cuenta) => {
    e.stopPropagation(); // Evitar que se seleccione la cuenta al hacer clic en eliminar
    
    const { total, saldo } = calcularTotales(cuenta);
    
    // Mensaje de confirmación personalizado
    let mensaje = `¿Estás seguro de eliminar la cuenta de "${cuenta.nombre}"?`;
    
    if (total > 0) {
      mensaje += `\n\nEsta cuenta tiene:\n- Total: ${formatCurrency(total)}\n- Saldo pendiente: ${formatCurrency(saldo)}\n- ${cuenta.productos.length} producto(s)\n- ${cuenta.abonos.length} abono(s)`;
    }
    
    if (window.confirm(mensaje)) {
      onDeleteClient(cuenta.id);
    }
  };

  if (cuentas.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-500 text-center">
          No hay cuentas registradas aún
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        Cuentas Registradas ({cuentas.length})
      </h2>
      
      <div className="space-y-3">
        {cuentas.map((cuenta) => {
          const { total, saldo, estado } = calcularTotales(cuenta);
          const isSelected = cuenta.id === selectedId;
          
          return (
            <div
              key={cuenta.id}
              onClick={() => onSelectClient(cuenta.id)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition duration-200 ${
                isSelected
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <FaUser className={`text-2xl ${isSelected ? 'text-blue-600' : 'text-gray-400'}`} />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{cuenta.nombre}</h3>
                    <div className="text-sm text-gray-600 mt-1">
                      <p>Total: <span className="font-medium">{formatCurrency(total)}</span></p>
                      <p>Saldo: <span className={`font-medium ${saldo > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {formatCurrency(saldo)}
                      </span></p>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-2">
                  {estado === 'PAGADA' ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                      <FaCheckCircle />
                      PAGADA
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full">
                      <FaClock />
                      ACTIVA
                    </span>
                  )}
                  
                  {/* Botón de eliminar */}
                  <button
                    onClick={(e) => handleDelete(e, cuenta)}
                    className="mt-2 text-red-600 hover:text-white hover:bg-red-600 p-2 rounded-lg transition duration-200 flex items-center gap-1 text-sm border border-red-300 hover:border-red-600"
                    title="Eliminar cuenta"
                  >
                    <FaTrash className="text-xs" />
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ClientList;
