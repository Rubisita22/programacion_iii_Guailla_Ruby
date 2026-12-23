import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateBusDto } from './dto/create-bus.dto';
import { UpdateBusDto } from './dto/update-bus.dto';
import { Bus } from './bus.interface';

@Injectable()
export class BusesService {
  private buses: Bus[] = [];

  create(dto: CreateBusDto): Bus {
    const placa = dto.placa.toUpperCase().trim();
    if (this.buses.some((bus) => bus.placa === placa)) throw new ConflictException('La placa ya está registrada');
    const bus: Bus = { id: randomUUID(), placa, marca: dto.marca.trim(), modelo: dto.modelo.trim(), anio: dto.anio, capacidad: dto.capacidad, operativo: dto.operativo ?? true };
    this.buses.push(bus);
    return bus;
  }

  findAll(operativo?: boolean, marca?: string) {
    let resultado = [...this.buses];
    if (operativo !== undefined) resultado = resultado.filter((bus) => bus.operativo === operativo);
    if (marca) resultado = resultado.filter((bus) => bus.marca.toLowerCase() === marca.toLowerCase());
    return { total: resultado.length, items: resultado };
  }

  findOne(id: string) { const bus = this.buses.find((item) => item.id === id); if (!bus) throw new NotFoundException('Bus no encontrado'); return bus; }

  update(id: string, dto: UpdateBusDto) {
    const bus = this.findOne(id);
    if (dto.placa) {
      const placa = dto.placa.toUpperCase().trim();
      if (this.buses.some((item) => item.placa === placa && item.id !== id)) throw new ConflictException('La placa ya está registrada');
      bus.placa = placa;
    }
    if (dto.marca !== undefined) bus.marca = dto.marca.trim();
    if (dto.modelo !== undefined) bus.modelo = dto.modelo.trim();
    if (dto.anio !== undefined) bus.anio = dto.anio;
    if (dto.capacidad !== undefined) bus.capacidad = dto.capacidad;
    if (dto.operativo !== undefined) bus.operativo = dto.operativo;
    return bus;
  }

  remove(id: string) { const index = this.buses.findIndex((bus) => bus.id === id); if (index < 0) throw new NotFoundException('Bus no encontrado'); this.buses.splice(index, 1); }
}
