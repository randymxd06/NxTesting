import { EstadoTarjeta, TipoCuenta } from '@e-bank/tarjeta_debito';

// Re-export TipoCuenta from shared library
export { TipoCuenta };

export interface CrearTarjetaDebitoDTO {
  clienteId: string;
  tipoCuenta: string;
}

export interface TarjetaDebitoResponse {
  id: string;
  numero: string;
  fechaVencimiento: string;
  cvv: string;
  estado: EstadoTarjeta;
  saldo: number;
  clienteId: string;
  tipoCuenta: TipoCuenta;
  fechaCreacion: string;
  fechaActualizacion: string;
}
