import { useCallback } from 'react';
import { Observable } from 'rxjs';
import { TarjetaDebitoPort } from '../ports/tarjeta-debito.port';
import { TarjetaDebito } from '../../domain/models/tarjeta-debito.model';
import { CrearTarjetaDebitoDTO } from '../../infrastructure/dtos/tarjeta-debito.dto';

interface UseTarjetaDebitoProps {
  tarjetaDebitoPort: TarjetaDebitoPort;
}

export const useTarjetaDebito = ({ tarjetaDebitoPort }: UseTarjetaDebitoProps) => {
  const buscarPorId = useCallback((id: string): Observable<TarjetaDebito | null> => {
    return tarjetaDebitoPort.buscarPorId(id);
  }, [tarjetaDebitoPort]);

  const listarPorCliente = useCallback((clienteId: string): Observable<TarjetaDebito[]> => {
    return tarjetaDebitoPort.listarPorCliente(clienteId);
  }, [tarjetaDebitoPort]);

  const crear = useCallback((dto: CrearTarjetaDebitoDTO): Observable<TarjetaDebito> => {
    return tarjetaDebitoPort.crear(dto);
  }, [tarjetaDebitoPort]);

  const bloquearTarjeta = useCallback((id: string): Observable<TarjetaDebito> => {
    return tarjetaDebitoPort.bloquearTarjeta(id);
  }, [tarjetaDebitoPort]);

  const desbloquearTarjeta = useCallback((id: string): Observable<TarjetaDebito> => {
    return tarjetaDebitoPort.desbloquearTarjeta(id);
  }, [tarjetaDebitoPort]);

  return {
    buscarPorId,
    listarPorCliente,
    crear,
    bloquearTarjeta,
    desbloquearTarjeta,
  };
};

