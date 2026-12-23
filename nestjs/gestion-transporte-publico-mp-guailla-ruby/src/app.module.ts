import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BusesModule } from './buses/buses.module';
import { ConductoresModule } from './conductores/conductores.module';
import { ParadasModule } from './paradas/paradas.module';
import { RutasModule } from './rutas/rutas.module';

@Module({
  imports: [BusesModule, ConductoresModule, ParadasModule, RutasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
