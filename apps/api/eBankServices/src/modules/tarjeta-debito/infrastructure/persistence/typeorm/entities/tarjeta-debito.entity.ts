import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { EstadoTarjeta } from '../../../../domain/enums/estado-tarjeta.enum';

@Entity('tarjetas_debito')
export class TarjetaDebitoEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 16, unique: true })
  numero!: string;

  @Column()
  fechaVencimiento!: Date;

  @Column({ length: 3 })
  cvv!: string;

  @Column({
    type: 'enum',
    enum: EstadoTarjeta,
    default: EstadoTarjeta.INACTIVA,
  })
  estado: EstadoTarjeta = EstadoTarjeta.INACTIVA;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  saldo = 0;

  @Column({ name: 'cliente_id' })
  clienteId!: string;

  @Column({ name: 'tipo_cuenta' })
  tipoCuenta!: string;

  @CreateDateColumn({ name: 'fecha_creacion' })
  fechaCreacion!: Date;

  @UpdateDateColumn({ name: 'fecha_actualizacion' })
  fechaActualizacion!: Date;
}
