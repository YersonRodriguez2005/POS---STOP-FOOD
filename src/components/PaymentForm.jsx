import React from 'react';
import { useState } from 'react';
import { FaMoneyBillWave, FaPlus } from 'react-icons/fa';

const PaymentForm = ({ onAddPayment, saldoPendiente }) => {
  const [monto, setMonto] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validaciones
    if (!monto || parseFloat(monto) <= 0) {
      alert('Por favor ingresa un monto válido');
      return;
    }

    const montoNumerico = parseFloat(monto);

    // Validar que el abono no supere el saldo pendiente
    if (montoNumerico > saldoPendiente) {
      alert(`El abono no puede ser mayor al saldo pendiente (${saldoPendiente.toLocaleString('es-CO')})`);
      return;
    }

    onAddPayment(montoNumerico);
    
    // Limpiar formulario
    setMonto('');
  };

  // Función para abonar el saldo completo
  const abonarTotal = () => {
    if (saldoPendiente > 0) {
      setMonto(saldoPendiente.toString());
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
        <FaMoneyBillWave className="text-purple-600" />
        Registrar Abono
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="monto" className="block text-sm font-medium text-gray-700 mb-1">
            Monto del Abono
          </label>
          <input
            type="number"
            id="monto"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            placeholder="0"
            min="0"
            step="any"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
          />
          {saldoPendiente > 0 && (
            <button
              type="button"
              onClick={abonarTotal}
              className="text-sm text-purple-600 hover:text-purple-800 mt-2"
            >
              Abonar saldo completo ({saldoPendiente.toLocaleString('es-CO')})
            </button>
          )}
        </div>
        
        <button
          type="submit"
          disabled={saldoPendiente === 0}
          className={`w-full font-semibold py-2 px-4 rounded-lg transition duration-200 flex items-center justify-center gap-2 ${
            saldoPendiente === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-purple-600 hover:bg-purple-700 text-white'
          }`}
        >
          <FaPlus />
          Registrar Abono
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;
