import React, { useEffect, useState } from 'react';
import { useTarjetaDebitoContext } from '../context/TarjetaDebitoContext';
import { TarjetaDebito } from '@e-bank/tarjeta_debito';

export const TarjetaDebitoList: React.FC<{ clienteId: string }> = ({ clienteId }) => {
  const [tarjetas, setTarjetas] = useState<TarjetaDebito[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  const { listarPorCliente, bloquearTarjeta, desbloquearTarjeta } = useTarjetaDebitoContext();

  useEffect(() => {
    setLoading(true);
    const subscription = listarPorCliente(clienteId).subscribe({
      next: (data) => {
        setTarjetas(data);
        setLoading(false);
      },
      error: (err) => {
        console.error('Error loading cards:', err);
        setError(err.message || 'Error al cargar las tarjetas');
        setLoading(false);
      }
    });
    
    return () => subscription.unsubscribe();
  }, [clienteId, listarPorCliente]);

  const handleBloquear = (id: string) => {
    bloquearTarjeta(id).subscribe({
      next: () => {
        // Refresh the list after blocking
        listarPorCliente(clienteId).subscribe({
          next: (data) => setTarjetas(data),
          error: (err) => {
            console.error('Error refreshing cards:', err);
            setError('Error al actualizar la lista');
          }
        });
      },
      error: (err) => {
        console.error('Error blocking card:', err);
        setError('Error al bloquear la tarjeta');
      }
    });
  };

  const handleDesbloquear = (id: string) => {
    desbloquearTarjeta(id).subscribe({
      next: () => {
        // Refresh the list after unblocking
        listarPorCliente(clienteId).subscribe({
          next: (data) => setTarjetas(data),
          error: (err) => {
            console.error('Error refreshing cards:', err);
            setError('Error al actualizar la lista');
          }
        });
      },
      error: (err) => {
        console.error('Error unblocking card:', err);
        setError('Error al desbloquear la tarjeta');
      }
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando tarjetas...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
        <strong className="font-bold">Error: </strong>
        <span>{error}</span>
      </div>
    );
  }

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'ACTIVA':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'BLOQUEADA':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'INACTIVA':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'VENCIDA':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Mis Tarjetas</h2>
        <span className="text-sm text-gray-600">
          {tarjetas.length} {tarjetas.length === 1 ? 'tarjeta' : 'tarjetas'}
        </span>
      </div>

      {tarjetas.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No hay tarjetas</h3>
          <p className="mt-1 text-sm text-gray-500">Comienza creando tu primera tarjeta de débito.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tarjetas.map((tarjeta) => (
            <div 
              key={tarjeta.id} 
              className="relative bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl shadow-lg overflow-hidden transform transition-all hover:scale-105 hover:shadow-xl"
            >
              {/* Card Design */}
              <div className="p-6 text-white">
                {/* Card Header */}
                <div className="flex justify-between items-start mb-8">
                  <div className="text-xs font-semibold opacity-80">
                    {tarjeta.tipoCuenta}
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getEstadoColor(tarjeta.estado)}`}>
                    {tarjeta.estado}
                  </span>
                </div>

                {/* Card Number */}
                <div className="mb-6">
                  <div className="text-xs opacity-70 mb-1">Número de Tarjeta</div>
                  <div className="text-lg font-mono tracking-wider">
                    •••• •••• •••• {tarjeta.numero.slice(-4)}
                  </div>
                </div>

                {/* Card Details */}
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-xs opacity-70 mb-1">Vencimiento</div>
                    <div className="text-sm font-mono">
                      {new Date(tarjeta.fechaVencimiento).toLocaleDateString('es-ES', { month: '2-digit', year: '2-digit' })}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs opacity-70 mb-1">Saldo</div>
                    <div className="text-xl font-bold">
                      ${tarjeta.saldo.toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="bg-white px-6 py-4 flex gap-2">
                {tarjeta.estado === 'ACTIVA' ? (
                  <button
                    onClick={() => handleBloquear(tarjeta.id)}
                    className="flex-1 px-4 py-2 text-sm font-medium text-red-700 bg-red-50 rounded-lg hover:bg-red-100 transition-colors border border-red-200"
                  >
                    <span role="img" aria-label="Bloquear">🔒</span> Bloquear
                  </button>
                ) : tarjeta.estado === 'BLOQUEADA' ? (
                  <button
                    onClick={() => handleDesbloquear(tarjeta.id)}
                    className="flex-1 px-4 py-2 text-sm font-medium text-green-700 bg-green-50 rounded-lg hover:bg-green-100 transition-colors border border-green-200"
                  >
                    <span role="img" aria-label="Desbloquear">🔓</span> Desbloquear
                  </button>
                ) : (
                  <button
                    disabled
                    className="flex-1 px-4 py-2 text-sm font-medium text-gray-500 bg-gray-100 rounded-lg cursor-not-allowed"
                  >
                    {tarjeta.estado}
                  </button>
                )}
                <button
                  className="px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors border border-blue-200"
                  title="Ver detalles"
                >
                  <span role="img" aria-label="Ver detalles">📋</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
