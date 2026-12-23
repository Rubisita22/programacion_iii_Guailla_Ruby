import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Conductor } from './conductor.interface';
import { CreateConductorDto } from './dto/create-conductor.dto';
import { UpdateConductorDto } from './dto/update-conductor.dto';

@Injectable()
export class ConductoresService {
  private conductores: Conductor[] = [];
  create(dto: CreateConductorDto) {
    if (this.conductores.some((item) => item.documento === dto.documento)) throw new ConflictException('El documento ya está registrado');
    const conductor = { id: randomUUID(), nombre: dto.nombre.trim(), documento: dto.documento, correo: dto.correo.toLowerCase().trim(), licencia: dto.licencia.trim(), activo: dto.activo ?? true };
    this.conductores.push(conductor); return conductor;
  }
  findAll(activo?: boolean) { return { total: this.conductores.filter((item) => activo === undefined || item.activo === activo).length, items: this.conductores.filter((item) => activo === undefined || item.activo === activo) }; }
  findOne(id: string) { const item = this.conductores.find((conductor) => conductor.id === id); if (!item) throw new NotFoundException('Conductor no encontrado'); return item; }
  update(id: string, dto: UpdateConductorDto) { const item = this.findOne(id); if (dto.nombre !== undefined) item.nombre = dto.nombre.trim(); if (dto.documento !== undefined) item.documento = dto.documento; if (dto.correo !== undefined) item.correo = dto.correo.toLowerCase().trim(); if (dto.licencia !== undefined) item.licencia = dto.licencia.trim(); if (dto.activo !== undefined) item.activo = dto.activo; return item; }
  remove(id: string) { const index = this.conductores.findIndex((item) => item.id === id); if (index < 0) throw new NotFoundException('Conductor no encontrado'); this.conductores.splice(index, 1); }
}
