import { Observable } from 'rxjs';
import { TarjetaDebitoPort } from '../../app/ports/tarjeta-debito.port';
import { TarjetaDebito, EstadoTarjeta } from '@e-bank/tarjeta_debito';
import { CrearTarjetaDebitoDTO, TipoCuenta } from '../dtos/tarjeta-debito.dto';

interface TarjetaDebitoResponse {
  id: string;
  numero: string;
  fechaVencimiento: string;
  cvv: string;
  estado: EstadoTarjeta;
  saldo: number;
  clienteId: string;
  tipoCuenta: string; // Keep as string for API response
  fechaCreacion: string;
  fechaActualizacion: string;
}

// Use import.meta.env for Vite instead of process.env
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

console.log('[TarjetaDebitoRestRepository] API_URL:', API_URL);

const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Something went wrong');
  }
  return response.json();
};

export class TarjetaDebitoRestRepository implements TarjetaDebitoPort {
  private readonly baseUrl = `${API_URL}/tarjetas-debito`;

  // Helper method to convert API response to domain model
  private toDomainModel(apiResponse: TarjetaDebitoResponse): TarjetaDebito {
    return new TarjetaDebito(
      apiResponse.id,
      apiResponse.numero,
      new Date(apiResponse.fechaVencimiento),
      apiResponse.cvv,
      apiResponse.estado,
      apiResponse.saldo,
      apiResponse.clienteId,
      apiResponse.tipoCuenta,
      new Date(apiResponse.fechaCreacion),
      new Date(apiResponse.fechaActualizacion)
    );
  }

  buscarPorId(id: string): Observable<TarjetaDebito | null> {
    return new Observable(subscriber => {
      fetch(`${this.baseUrl}/${id}`)
        .then(response => handleResponse<TarjetaDebitoResponse>(response))
        .then(tarjeta => {
          const result = tarjeta ? new TarjetaDebito(
            tarjeta.id,
            tarjeta.numero,
            new Date(tarjeta.fechaVencimiento),
            tarjeta.cvv,
            tarjeta.estado,
            tarjeta.saldo,
            tarjeta.clienteId,
            tarjeta.tipoCuenta as TipoCuenta, // Cast the string to TipoCuenta enum
            new Date(tarjeta.fechaCreacion),
            new Date(tarjeta.fechaActualizacion)
          ) : null;
          subscriber.next(result);
          subscriber.complete();
        })
        .catch(error => subscriber.error(error));
    });
  }

  listarPorCliente(clienteId: string): Observable<TarjetaDebito[]> {
    return new Observable(subscriber => {
      fetch(`${this.baseUrl}/cliente/${clienteId}`)
        .then(response => handleResponse<TarjetaDebitoResponse[]>(response))
        .then(tarjetas => {
          const result = tarjetas.map(t => new TarjetaDebito(
            t.id,
            t.numero,
            new Date(t.fechaVencimiento),
            t.cvv,
            t.estado,
            t.saldo,
            t.clienteId,
            t.tipoCuenta as TipoCuenta, // Cast to TipoCuenta enum
            new Date(t.fechaCreacion),
            new Date(t.fechaActualizacion)
          ));
          subscriber.next(result);
          subscriber.complete();
        })
        .catch(error => subscriber.error(error));
    });
  }

  crear(dto: CrearTarjetaDebitoDTO): Observable<TarjetaDebito> {
    return new Observable(subscriber => {
      fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...dto,
          // Ensure tipoCuenta is properly typed when sending to the API
          tipoCuenta: dto.tipoCuenta as string
        }),
      })
        .then(response => handleResponse<TarjetaDebitoResponse>(response))
        .then(tarjeta => {
          const result = new TarjetaDebito(
            tarjeta.id,
            tarjeta.numero,
            new Date(tarjeta.fechaVencimiento),
            tarjeta.cvv,
            tarjeta.estado,
            tarjeta.saldo,
            tarjeta.clienteId,
            tarjeta.tipoCuenta as TipoCuenta, // Cast to TipoCuenta enum
            new Date(tarjeta.fechaCreacion),
            new Date(tarjeta.fechaActualizacion)
          );
          subscriber.next(result);
          subscriber.complete();
        })
        .catch(error => subscriber.error(error));
    });
  }

  bloquearTarjeta(id: string): Observable<TarjetaDebito> {
    return new Observable(subscriber => {
      fetch(`${this.baseUrl}/${id}/bloquear`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
      })
        .then(response => handleResponse<TarjetaDebitoResponse>(response))
        .then(tarjeta => {
          const result = new TarjetaDebito(
            tarjeta.id,
            tarjeta.numero,
            new Date(tarjeta.fechaVencimiento),
            tarjeta.cvv,
            tarjeta.estado,
            tarjeta.saldo,
            tarjeta.clienteId,
            tarjeta.tipoCuenta as TipoCuenta, // Cast to TipoCuenta enum
            new Date(tarjeta.fechaCreacion),
            new Date(tarjeta.fechaActualizacion)
          );
          subscriber.next(result);
          subscriber.complete();
        })
        .catch(error => subscriber.error(error));
    });
  }

  desbloquearTarjeta(id: string): Observable<TarjetaDebito> {
    return new Observable(subscriber => {
      fetch(`${this.baseUrl}/${id}/desbloquear`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
      })
        .then(response => handleResponse<TarjetaDebitoResponse>(response))
        .then(tarjeta => {
          const result = new TarjetaDebito(
            tarjeta.id,
            tarjeta.numero,
            new Date(tarjeta.fechaVencimiento),
            tarjeta.cvv,
            tarjeta.estado,
            tarjeta.saldo,
            tarjeta.clienteId,
            tarjeta.tipoCuenta as TipoCuenta, // Cast to TipoCuenta enum
            new Date(tarjeta.fechaCreacion),
            new Date(tarjeta.fechaActualizacion)
          );
          subscriber.next(result);
          subscriber.complete();
        })
        .catch(error => subscriber.error(error));
    });
  }
}
