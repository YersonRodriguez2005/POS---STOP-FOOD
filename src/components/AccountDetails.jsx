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
  // Calcular saldo pendiente
  const total = cuenta.productos.reduce((sum, prod) => sum + prod.subtotal, 0);
  const abonado = cuenta.abonos.reduce((sum, abono) => sum + abono.monto, 0);
  const saldoPendiente = total - abonado;

  return (
    <div>
      {/* Botón para volver */}
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold transition"
      >
        <FaArrowLeft />
        Volver a la lista
      </button>

      {/* Resumen de la cuenta */}
      <SummaryCard cuenta={cuenta} />

      {/* Formulario para agregar productos */}
      <ProductForm onAddProduct={onAddProduct} />

      {/* Lista de productos */}
      <div className="mb-6">
        <ProductList 
          productos={cuenta.productos} 
          onDeleteProduct={onDeleteProduct}
        />
      </div>

      {/* Formulario para registrar abonos */}
      <PaymentForm 
        onAddPayment={onAddPayment} 
        saldoPendiente={saldoPendiente}
      />

      {/* Lista de abonos */}
      <PaymentList 
        abonos={cuenta.abonos} 
        onDeletePayment={onDeletePayment}
      />
    </div>
  );
};

export default AccountDetails;
