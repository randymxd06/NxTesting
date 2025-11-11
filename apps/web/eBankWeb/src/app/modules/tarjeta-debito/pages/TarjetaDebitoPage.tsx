import React, { useState } from 'react';
import { TarjetaDebitoProvider } from '../context/TarjetaDebitoContext';
import { TarjetaDebitoList } from '../components/TarjetaDebitoList';
import { CrearTarjetaForm } from '../components/CrearTarjetaForm';

export const TarjetaDebitoPage: React.FC = () => {
  // For demo purposes, using a hardcoded clienteId
  // In a real app, this would come from authentication/context
  const clienteId = 'demo-client-123';
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTarjetaCreated = () => {
    setShowCreateForm(false);
    setRefreshKey(prev => prev + 1); // Trigger refresh of the list
  };

  return (
    <TarjetaDebitoProvider>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Gestión de Tarjetas de Débito</h1>
              <p className="text-gray-600 mt-2">
                Administra tus tarjetas de débito, consulta saldos y gestiona el estado de tus tarjetas.
              </p>
            </div>
            <button
              onClick={() => setShowCreateForm(!showCreateForm)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md"
            >
              {showCreateForm ? 'Cancelar' : '+ Nueva Tarjeta'}
            </button>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-1">
                <span role="img" aria-label="Seguridad">🔒</span> Seguridad
              </h3>
              <p className="text-sm text-blue-700">Bloquea y desbloquea tus tarjetas al instante</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h3 className="font-semibold text-green-900 mb-1">
                <span role="img" aria-label="Control Total">💰</span> Control Total
              </h3>
              <p className="text-sm text-green-700">Consulta saldos y movimientos en tiempo real</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <h3 className="font-semibold text-purple-900 mb-1">
                <span role="img" aria-label="Gestión Rápida">⚡</span> Gestión Rápida
              </h3>
              <p className="text-sm text-purple-700">Crea y administra múltiples tarjetas</p>
            </div>
          </div>
        </div>

        {/* Create Form */}
        {showCreateForm && (
          <div className="mb-8 bg-white p-6 rounded-lg shadow-lg border border-gray-200">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">Crear Nueva Tarjeta</h2>
            <CrearTarjetaForm 
              clienteId={clienteId} 
              onSuccess={handleTarjetaCreated}
              onCancel={() => setShowCreateForm(false)}
            />
          </div>
        )}
        
        {/* Cards List */}
        <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
          <TarjetaDebitoList key={refreshKey} clienteId={clienteId} />
        </div>
      </div>
    </TarjetaDebitoProvider>
  );
};

export default TarjetaDebitoPage;
