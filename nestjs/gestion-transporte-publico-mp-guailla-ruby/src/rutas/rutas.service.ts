import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Ruta } from './ruta.interface';
import { CreateRutaDto } from './dto/create-ruta.dto';
import { UpdateRutaDto } from './dto/update-ruta.dto';

@Injectable()
export class RutasService {
  private rutas: Ruta[] = [];
  create(dto: CreateRutaDto) { const codigo = dto.codigo.toUpperCase().trim(); if (this.rutas.some((item) => item.codigo === codigo)) throw new ConflictException('El código de ruta ya existe'); const ruta = { id: randomUUID(), codigo, nombre: dto.nombre.trim(), origen: dto.origen.trim(), destino: dto.destino.trim(), distanciaKm: dto.distanciaKm, activa: dto.activa ?? true }; this.rutas.push(ruta); return ruta; }
  findAll(activa?: boolean, buscar?: string) { let items = this.rutas.filter((item) => activa === undefined || item.activa === activa); if (buscar) { const text = buscar.toLowerCase(); items = items.filter((item) => `${item.codigo} ${item.nombre} ${item.origen} ${item.destino}`.toLowerCase().includes(text)); } return { total: items.length, items }; }
  findOne(id: string) { const item = this.rutas.find((ruta) => ruta.id === id); if (!item) throw new NotFoundException('Ruta no encontrada'); return item; }
  update(id: string, dto: UpdateRutaDto) { const item = this.findOne(id); if (dto.codigo !== undefined) item.codigo = dto.codigo.toUpperCase().trim(); if (dto.nombre !== undefined) item.nombre = dto.nombre.trim(); if (dto.origen !== undefined) item.origen = dto.origen.trim(); if (dto.destino !== undefined) item.destino = dto.destino.trim(); if (dto.distanciaKm !== undefined) item.distanciaKm = dto.distanciaKm; if (dto.activa !== undefined) item.activa = dto.activa; return item; }
  remove(id: string) { const index = this.rutas.findIndex((item) => item.id === id); if (index < 0) throw new NotFoundException('Ruta no encontrada'); this.rutas.splice(index, 1); }
}
