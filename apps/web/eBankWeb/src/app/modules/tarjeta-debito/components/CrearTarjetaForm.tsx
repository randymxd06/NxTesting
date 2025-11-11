import React, { useState } from 'react';
import { useTarjetaDebitoContext } from '../context/TarjetaDebitoContext';
import { TipoCuenta } from '@e-bank/tarjeta_debito';

interface CrearTarjetaFormProps {
  clienteId: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export const CrearTarjetaForm: React.FC<CrearTarjetaFormProps> = ({ 
  clienteId, 
  onSuccess,
  onCancel 
}) => {
  const [tipoCuenta, setTipoCuenta] = useState<TipoCuenta>(TipoCuenta.AHORROS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { crear } = useTarjetaDebitoContext();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    crear({ clienteId, tipoCuenta: tipoCuenta as string }).subscribe({
      next: () => {
        setLoading(false);
        onSuccess();
      },
      error: (err) => {
        console.error('Error creating card:', err);
        setError(err.message || 'Error al crear la tarjeta');
        setLoading(false);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          <strong className="font-bold">Error: </strong>
          <span>{error}</span>
        </div>
      )}

      <div>
        <label htmlFor="tipoCuenta" className="block text-sm font-medium text-gray-700 mb-2">
          Tipo de Cuenta
        </label>
        <select
          id="tipoCuenta"
          value={tipoCuenta}
          onChange={(e) => setTipoCuenta(e.target.value as TipoCuenta)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          disabled={loading}
        >
          <option value={TipoCuenta.AHORROS}>Ahorros</option>
          <option value={TipoCuenta.CORRIENTE}>Corriente</option>
          <option value={TipoCuenta.NOMINA}>Nómina</option>
          <option value={TipoCuenta.PLAZO_FIJO}>Plazo Fijo</option>
          <option value={TipoCuenta.JUVENIL}>Juvenil</option>
        </select>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-blue-900 mb-2">Información de la nueva tarjeta:</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Se generará un número de tarjeta único de 16 dígitos</li>
          <li>• CVV de 3 dígitos para seguridad</li>
          <li>• Fecha de vencimiento: 5 años desde hoy</li>
          <li>• Estado inicial: INACTIVA (debe activarse después)</li>
          <li>• Saldo inicial: $0.00</li>
        </ul>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
        >
          {loading ? 'Creando...' : 'Crear Tarjeta'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors font-medium"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};
