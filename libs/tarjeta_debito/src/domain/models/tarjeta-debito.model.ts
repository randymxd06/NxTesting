import { EstadoTarjeta } from '../enums/estado-tarjeta.enum';

export class TarjetaDebito {
  constructor(
    public readonly id: string,
    public readonly numero: string,
    public readonly fechaVencimiento: Date,
    public readonly cvv: string,
    public estado: EstadoTarjeta,
    public saldo: number,
    public readonly clienteId: string,
    public readonly tipoCuenta: string,
    public readonly fechaCreacion: Date,
    public fechaActualizacion: Date,
  ) {}

  static crear(dto: CrearTarjetaDebitoDTO): TarjetaDebito {
    // Generate random card number (16 digits)
    const numero = Array(16).fill(0).map(() => Math.floor(Math.random() * 10)).join('');
    
    // Generate random CVV (3 digits)
    const cvv = Array(3).fill(0).map(() => Math.floor(Math.random() * 10)).join('');
    
    // Set expiration date to 5 years from now
    const fechaVencimiento = new Date();
    fechaVencimiento.setFullYear(fechaVencimiento.getFullYear() + 5);
    
    const now = new Date();
    
    return new TarjetaDebito(
      crypto.randomUUID(),
      numero,
      fechaVencimiento,
      cvv,
      EstadoTarjeta.INACTIVA,
      0,
      dto.clienteId,
      dto.tipoCuenta,
      now,
      now
    );
  }

  activar(): void {
    if (this.estado === EstadoTarjeta.ACTIVA) {
      throw new Error('La tarjeta ya está activa');
    }
    this.estado = EstadoTarjeta.ACTIVA;
    this.fechaActualizacion = new Date();
  }

  bloquear(): void {
    this.estado = EstadoTarjeta.BLOQUEADA;
    this.fechaActualizacion = new Date();
  }

  acreditar(monto: number): void {
    if (monto <= 0) {
      throw new Error('El monto debe ser mayor a cero');
    }
    this.saldo += monto;
    this.fechaActualizacion = new Date();
  }

  debitar(monto: number): void {
    if (monto <= 0) {
      throw new Error('El monto debe ser mayor a cero');
    }
    if (this.saldo < monto) {
      throw new Error('Saldo insuficiente');
    }
    this.saldo -= monto;
    this.fechaActualizacion = new Date();
  }

  estaVencida(): boolean {
    return new Date() > this.fechaVencimiento;
  }
}

export interface CrearTarjetaDebitoDTO {
  clienteId: string;
  tipoCuenta: string;
}
