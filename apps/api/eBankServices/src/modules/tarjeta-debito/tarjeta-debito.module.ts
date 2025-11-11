import { Module } from '@nestjs/common';
import { TarjetaDebitoInMemoryRepository } from './infrastructure/in-memory/tarjeta-debito.in-memory.repository';
import { TarjetaDebitoService, TARJETA_DEBITO_REPOSITORY } from './application/services/tarjeta-debito.service';
import { TarjetaDebitoController } from './infrastructure/controllers/tarjeta-debito.controller';

@Module({
  controllers: [TarjetaDebitoController],
  providers: [
    {
      provide: TARJETA_DEBITO_REPOSITORY,
      useClass: TarjetaDebitoInMemoryRepository,
    },
    TarjetaDebitoService,
  ],
  exports: [TarjetaDebitoService],
})
export class TarjetaDebitoModule {}
