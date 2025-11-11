import { TarjetaDebito, CrearTarjetaDebitoDTO } from '../models/tarjeta-debito.model';

export interface TarjetaDebitoRepositoryPort {
  crear(dto: CrearTarjetaDebitoDTO): Promise<TarjetaDebito>;
  buscarPorId(id: string): Promise<TarjetaDebito | null>;
  buscarPorNumero(numero: string): Promise<TarjetaDebito | null>;
  actualizar(tarjeta: TarjetaDebito): Promise<TarjetaDebito>;
  listarPorCliente(clienteId: string): Promise<TarjetaDebito[]>;
  bloquearTarjeta(id: string): Promise<TarjetaDebito>;
  desbloquearTarjeta(id: string): Promise<TarjetaDebito>;
}

export const TARJETA_DEBITO_REPOSITORY_PORT = 'TarjetaDebitoRepositoryPort';
