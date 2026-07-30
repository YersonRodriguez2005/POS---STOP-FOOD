import React from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import SummaryCard from './SummaryCard';
import ProductForm from './ProductForm';
import ProductList from './ProductList';
import PaymentForm from './PaymentForm';
import PaymentList from './PaymentList';

const AccountDetails = ({ 
  cuenta, 
  onBack, 
  onAddProduct, 
  onDeleteProduct,
  onAddPayment,
  onDeletePayment 
}) => {
  const total = cuenta.productos.reduce((sum, prod) => sum + prod.subtotal, 0);
  const abonado = cuenta.abonos.reduce((sum, abono) => sum + abono.monto, 0);
  const saldoPendiente = total - abonado;

  return (
    <div className="flex flex-col gap-6">
      {/* Navegación Superior */}
      <div className="flex items-center">
        <button
          onClick={onBack}
          className="group flex items-center gap-2 px-4 py-2 bg-white/50 hover:bg-white rounded-full text-brand-black/70 hover:text-brand-orange font-bold text-sm transition-all shadow-sm border border-white/60 hover:shadow-md"
        >
          <FaArrowLeft className="transition-transform group-hover:-translate-x-1" />
          Volver a las mesas
        </button>
      </div>

      {/* Tarjeta Hero de Resumen */}
      <SummaryCard cuenta={cuenta} />

      {/* Dashboard Grid - Productos a la izquierda, Pagos a la derecha */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Columna Izquierda: Gestión de Productos */}
        <div className="flex flex-col gap-6">
          <div className="bg-white/40 rounded-2xl p-1 border border-white/50">
            <ProductForm onAddProduct={onAddProduct} />
          </div>
          <div className="bg-white/40 rounded-2xl p-1 border border-white/50 flex-1">
            <ProductList 
              productos={cuenta.productos} 
              onDeleteProduct={onDeleteProduct}
            />
          </div>
        </div>

        {/* Columna Derecha: Gestión de Abonos/Pagos */}
        <div className="flex flex-col gap-6">
          <div className="bg-white/40 rounded-2xl p-1 border border-white/50">
            <PaymentForm 
              onAddPayment={onAddPayment} 
              saldoPendiente={saldoPendiente}
            />
          </div>
          <div className="bg-white/40 rounded-2xl p-1 border border-white/50 flex-1">
            <PaymentList 
              abonos={cuenta.abonos} 
              onDeletePayment={onDeletePayment}
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default AccountDetails;