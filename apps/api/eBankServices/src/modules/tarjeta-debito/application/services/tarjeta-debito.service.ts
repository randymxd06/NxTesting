import { Injectable, Inject } from '@nestjs/common';
import { 
  TarjetaDebito, 
  CrearTarjetaDebitoDTO, 
  TarjetaDebitoRepositoryPort 
} from '@e-bank/tarjeta_debito';

export const TARJETA_DEBITO_REPOSITORY = 'TarjetaDebitoRepositoryPort';

@Injectable()
export class TarjetaDebitoService {
  constructor(
    @Inject(TARJETA_DEBITO_REPOSITORY)
    private readonly tarjetaDebitoRepository: TarjetaDebitoRepositoryPort,
  ) {}

  async crearTarjeta(dto: CrearTarjetaDebitoDTO): Promise<TarjetaDebito> {
    return this.tarjetaDebitoRepository.crear(dto);
  }

  async buscarPorId(id: string): Promise<TarjetaDebito | null> {
    return this.tarjetaDebitoRepository.buscarPorId(id);
  }

  async listarPorCliente(clienteId: string): Promise<TarjetaDebito[]> {
    return this.tarjetaDebitoRepository.listarPorCliente(clienteId);
  }

  async bloquearTarjeta(id: string): Promise<TarjetaDebito> {
    return this.tarjetaDebitoRepository.bloquearTarjeta(id);
  }

  async desbloquearTarjeta(id: string): Promise<TarjetaDebito> {
    return this.tarjetaDebitoRepository.desbloquearTarjeta(id);
  }
}
