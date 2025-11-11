import React, { createContext, useContext, ReactNode, useMemo } from 'react';
import { TarjetaDebitoRestRepository } from '../infrastructure/repositories/tarjeta-debito.rest.repository';
import { useTarjetaDebito } from '../app/services/tarjeta-debito.service';

// Create the context with a default value of undefined
const TarjetaDebitoContext = createContext<ReturnType<typeof useTarjetaDebito> | undefined>(undefined);

interface TarjetaDebitoProviderProps {
  children: ReactNode;
}

export const TarjetaDebitoProvider: React.FC<TarjetaDebitoProviderProps> = ({ children }) => {
  // Create the repository instance inside the component
  const tarjetaDebitoRepository = useMemo(() => new TarjetaDebitoRestRepository(), []);
  
  // Call the hook inside the component
  const tarjetaDebitoService = useTarjetaDebito({ tarjetaDebitoPort: tarjetaDebitoRepository });

  return (
    <TarjetaDebitoContext.Provider value={tarjetaDebitoService}>
      {children}
    </TarjetaDebitoContext.Provider>
  );
};

export const useTarjetaDebitoContext = () => {
  const context = useContext(TarjetaDebitoContext);
  if (context === undefined) {
    throw new Error('useTarjetaDebitoContext must be used within a TarjetaDebitoProvider');
  }
  return context;
};
