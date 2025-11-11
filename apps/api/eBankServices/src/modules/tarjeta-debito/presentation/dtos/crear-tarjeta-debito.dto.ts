import { IsEnum, IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CrearTarjetaDebitoDto {
  @IsUUID()
  @IsNotEmpty()
  clienteId: string;

  @IsString()
  @IsNotEmpty()
  tipoCuenta: string;
}
