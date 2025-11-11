import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEnum } from 'class-validator';
import { TipoCuenta } from '../../domain/enums/tipo-cuenta.enum';

export class CrearTarjetaDebitoDto {
  @ApiProperty({ description: 'ID del cliente dueño de la tarjeta' })
  @IsString()
  @IsNotEmpty()
  clienteId!: string;

  @ApiProperty({ 
    description: 'Tipo de cuenta asociada a la tarjeta',
    enum: TipoCuenta,
    example: TipoCuenta.AHORROS 
  })
  @IsEnum(TipoCuenta)
  @IsNotEmpty()
  tipoCuenta!: TipoCuenta;
}
