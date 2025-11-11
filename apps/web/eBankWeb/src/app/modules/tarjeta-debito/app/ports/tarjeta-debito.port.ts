import { Observable } from 'rxjs';
import { TarjetaDebito } from '@e-bank/tarjeta_debito';
import { CrearTarjetaDebitoDTO } from '../../infrastructure/dtos/tarjeta-debito.dto';

export interface TarjetaDebitoPort {
  buscarPorId(id: string): Observable<TarjetaDebito | null>;
  listarPorCliente(clienteId: string): Observable<TarjetaDebito[]>;
  crear(dto: CrearTarjetaDebitoDTO): Observable<TarjetaDebito>;
  bloquearTarjeta(id: string): Observable<TarjetaDebito>;
  desbloquearTarjeta(id: string): Observable<TarjetaDebito>;
}
