import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { 
  TarjetaDebito, 
  EstadoTarjeta, 
  TipoCuenta, 
  CrearTarjetaDebitoDTO, 
  TarjetaDebitoRepositoryPort 
} from '@e-bank/tarjeta_debito';

@Injectable()
export class TarjetaDebitoInMemoryRepository implements TarjetaDebitoRepositoryPort {
  private readonly tarjetas: Map<string, TarjetaDebito> = new Map();

  async crear(dto: CrearTarjetaDebitoDTO): Promise<TarjetaDebito> {
    const now = new Date();
    const tarjeta = new TarjetaDebito(
      uuidv4(),
      this.generarNumeroTarjeta(),
      this.generarFechaVencimiento(),
      Math.floor(100 + Math.random() * 900).toString(), // 3-digit CVV
      EstadoTarjeta.ACTIVA,
      0, // saldo inicial
      dto.clienteId,
      dto.tipoCuenta as TipoCuenta,
      now,
      now
    );
    
    this.tarjetas.set(tarjeta.id, tarjeta);
    return tarjeta;
  }

  private generarNumeroTarjeta(): string {
    return Array(16).fill(0).map(() => Math.floor(Math.random() * 10)).join('');
  }

  private generarFechaVencimiento(): Date {
    const fecha = new Date();
    fecha.setFullYear(fecha.getFullYear() + 5); // 5 years from now
    return fecha;
  }

  async buscarPorId(id: string): Promise<TarjetaDebito | null> {
    return this.tarjetas.get(id) || null;
  }

  async listarPorCliente(clienteId: string): Promise<TarjetaDebito[]> {
    return Array.from(this.tarjetas.values()).filter(
      (tarjeta) => tarjeta.clienteId === clienteId
    );
  }

  async buscarPorNumero(numero: string): Promise<TarjetaDebito | null> {
    return Array.from(this.tarjetas.values()).find(
      (tarjeta) => tarjeta.numero === numero
    ) || null;
  }

  async actualizar(tarjeta: TarjetaDebito): Promise<TarjetaDebito> {
    if (!this.tarjetas.has(tarjeta.id)) {
      throw new Error('Tarjeta no encontrada');
    }
    // Create a new TarjetaDebito instance with updated values
    const tarjetaActualizada = new TarjetaDebito(
      tarjeta.id,
      tarjeta.numero,
      tarjeta.fechaVencimiento,
      tarjeta.cvv,
      tarjeta.estado,
      tarjeta.saldo,
      tarjeta.clienteId,
      tarjeta.tipoCuenta,
      tarjeta.fechaCreacion,
      new Date() // Update the last modified date
    );
    this.tarjetas.set(tarjeta.id, tarjetaActualizada);
    return tarjetaActualizada;
  }

  async bloquearTarjeta(id: string): Promise<TarjetaDebito> {
    const tarjeta = this.tarjetas.get(id);
    if (!tarjeta) {
      throw new Error('Tarjeta no encontrada');
    }
    tarjeta.bloquear();
    this.tarjetas.set(id, tarjeta);
    return tarjeta;
  }

  async desbloquearTarjeta(id: string): Promise<TarjetaDebito> {
    const tarjeta = this.tarjetas.get(id);
    if (!tarjeta) {
      throw new Error('Tarjeta no encontrada');
    }
    tarjeta.activar();
    this.tarjetas.set(id, tarjeta);
    return tarjeta;
  }
}
