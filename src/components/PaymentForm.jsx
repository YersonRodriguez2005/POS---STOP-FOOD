import React, { useState } from 'react';
import { FaMoneyBillWave, FaCheck, FaWallet } from 'react-icons/fa';

const PaymentForm = ({ onAddPayment, saldoPendiente }) => {
  const [montoDisplay, setMontoDisplay] = useState('');
  const [montoReal, setMontoReal] = useState('');

  const handleCurrencyChange = (e) => {
    const rawValue = e.target.value.replace(/\D/g, '');
    if (rawValue) {
      setMontoReal(rawValue);
      setMontoDisplay(new Intl.NumberFormat('es-CO').format(parseInt(rawValue)));
    } else {
      setMontoReal('');
      setMontoDisplay('');
    }
  };

  const abonarTotal = () => {
    if (saldoPendiente > 0) {
      setMontoReal(saldoPendiente.toString());
      setMontoDisplay(new Intl.NumberFormat('es-CO').format(saldoPendiente));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!montoReal || parseFloat(montoReal) <= 0) {
      alert('Por favor ingresa un monto válido');
      return;
    }

    const montoNumerico = parseFloat(montoReal);

    if (montoNumerico > saldoPendiente) {
      alert(`El abono no puede ser mayor al saldo pendiente (${saldoPendiente.toLocaleString('es-CO')})`);
      return;
    }

    onAddPayment(montoNumerico);
    setMontoDisplay('');
    setMontoReal('');
  };

  const isPagada = saldoPendiente === 0;

  return (
    <div className={`p-5 transition-opacity duration-300 ${isPagada ? 'opacity-50' : 'opacity-100'}`}>
      <h3 className="text-lg font-extrabold text-brand-black mb-5 flex items-center gap-2">
        <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-600">
          <FaMoneyBillWave className="text-sm" />
        </div>
        Registrar Abono
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-brand-black/70 mb-1.5 ml-1 uppercase tracking-wide">
            Monto a Ingresar
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-black/40 font-bold">$</span>
            <input
              type="text"
              value={montoDisplay}
              onChange={handleCurrencyChange}
              placeholder="0"
              disabled={isPagada}
              className="w-full pl-8 pr-4 py-3 bg-white/60 border border-white/80 rounded-xl focus:bg-white focus:ring-4 focus:ring-emerald-500/15 focus:border-emerald-500 outline-none transition-all duration-300 placeholder:text-brand-black/30 shadow-inner shadow-brand-black/5 disabled:cursor-not-allowed text-lg font-bold"
            />
          </div>

          {/* Quick Action Pill en lugar de texto plano */}
          {!isPagada && (
            <div className="mt-3 flex items-center">
              <button
                type="button"
                onClick={abonarTotal}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-black/5 hover:bg-brand-black/10 text-brand-black/70 rounded-full text-xs font-bold transition-colors border border-brand-black/10"
              >
                <FaWallet className="text-[10px]" />
                Abonar total: {saldoPendiente.toLocaleString('es-CO')}
              </button>
            </div>
          )}
        </div>
        
        <button
          type="submit"
          disabled={isPagada}
          className={`w-full font-bold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg border border-white/20 mt-2 ${
            isPagada
              ? 'bg-brand-black/10 text-brand-black/40 cursor-not-allowed shadow-none'
              : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/30 active:scale-95'
          }`}
        >
          <FaCheck className="text-sm" />
          Confirmar Pago
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;