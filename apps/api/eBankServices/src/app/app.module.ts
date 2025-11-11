import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TarjetaDebitoModule } from '../modules/tarjeta-debito/tarjeta-debito.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TarjetaDebitoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
