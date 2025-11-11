import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TarjetaDebitoEntity } from '../entities/tarjeta-debito.entity';
import { TarjetaDebito, CrearTarjetaDebitoDTO } from '../../../../domain/models/tarjeta-debito.model';
import { EstadoTarjeta } from '../../../../domain/enums/estado-tarjeta.enum';
import { TarjetaDebitoRepositoryPort } from '../../../../domain/ports/tarjeta-debito.port';

@Injectable()
export class TarjetaDebitoTypeOrmRepository implements TarjetaDebitoRepositoryPort {
  constructor(
    @InjectRepository(TarjetaDebitoEntity)
    private readonly repository: Repository<TarjetaDebitoEntity>,
  ) {}

  private toDomain(entity: TarjetaDebitoEntity): TarjetaDebito {
    return new TarjetaDebito(
      entity.id,
      entity.numero,
      entity.fechaVencimiento,
      entity.cvv,
      entity.estado,
      parseFloat(entity.saldo.toString()),
      entity.clienteId,
      entity.tipoCuenta,
      entity.fechaCreacion,
      entity.fechaActualizacion,
    );
  }

  private toPersistence(tarjeta: TarjetaDebito): Partial<TarjetaDebitoEntity> {
    return {
      id: tarjeta.id,
      numero: tarjeta.numero,
      fechaVencimiento: tarjeta.fechaVencimiento,
      cvv: tarjeta.cvv,
      estado: tarjeta.estado,
      saldo: tarjeta.saldo,
      clienteId: tarjeta.clienteId,
      tipoCuenta: tarjeta.tipoCuenta,
      fechaCreacion: tarjeta.fechaCreacion,
      fechaActualizacion: tarjeta.fechaActualizacion,
    };
  }

  async crear(dto: CrearTarjetaDebitoDTO): Promise<TarjetaDebito> {
    const tarjeta = TarjetaDebito.crear(dto);
    const entity = this.repository.create(this.toPersistence(tarjeta));
    const saved = await this.repository.save(entity);
    return this.toDomain(saved);
  }

  async buscarPorId(id: string): Promise<TarjetaDebito | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async buscarPorNumero(numero: string): Promise<TarjetaDebito | null> {
    const entity = await this.repository.findOne({ where: { numero } });
    return entity ? this.toDomain(entity) : null;
  }

  async actualizar(tarjeta: TarjetaDebito): Promise<TarjetaDebito> {
    const entity = this.toPersistence(tarjeta);
    const updated = await this.repository.save(entity);
    return this.toDomain(updated);
  }

  async listarPorCliente(clienteId: string): Promise<TarjetaDebito[]> {
    const entities = await this.repository.find({ where: { clienteId } });
    return entities.map(entity => this.toDomain(entity));
  }

  async bloquearTarjeta(id: string): Promise<TarjetaDebito> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) {
      throw new Error('Tarjeta no encontrada');
    }
    entity.estado = EstadoTarjeta.BLOQUEADA;
    const updated = await this.repository.save(entity);
    return this.toDomain(updated);
  }

  async desbloquearTarjeta(id: string): Promise<TarjetaDebito> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) {
      throw new Error('Tarjeta no encontrada');
    }
    entity.estado = EstadoTarjeta.ACTIVA;
    const updated = await this.repository.save(entity);
    return this.toDomain(updated);
  }
}
