import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { TarjetaDebito, CrearTarjetaDebitoDTO } from '@e-bank/tarjeta_debito';
import { TarjetaDebitoService } from '../../application/services/tarjeta-debito.service';

@Controller('tarjetas-debito')
export class TarjetaDebitoController {
  constructor(private readonly tarjetaDebitoService: TarjetaDebitoService) {}

  @Post()
  async crear(@Body() dto: CrearTarjetaDebitoDTO): Promise<TarjetaDebito> {
    return this.tarjetaDebitoService.crearTarjeta(dto);
  }

  @Get(':id')
  async buscarPorId(@Param('id') id: string): Promise<TarjetaDebito | null> {
    return this.tarjetaDebitoService.buscarPorId(id);
  }

  @Get('cliente/:clienteId')
  async listarPorCliente(@Param('clienteId') clienteId: string): Promise<TarjetaDebito[]> {
    return this.tarjetaDebitoService.listarPorCliente(clienteId);
  }

  @Put(':id/bloquear')
  async bloquear(@Param('id') id: string): Promise<TarjetaDebito> {
    return this.tarjetaDebitoService.bloquearTarjeta(id);
  }

  @Put(':id/desbloquear')
  async desbloquear(@Param('id') id: string): Promise<TarjetaDebito> {
    return this.tarjetaDebitoService.desbloquearTarjeta(id);
  }
}
