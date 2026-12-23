import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query } from '@nestjs/common';
import { RutasService } from './rutas.service';
import { CreateRutaDto } from './dto/create-ruta.dto';
import { UpdateRutaDto } from './dto/update-ruta.dto';
@Controller('rutas')
export class RutasController { constructor(private readonly service: RutasService) {} @Post() create(@Body() dto: CreateRutaDto) { return this.service.create(dto); } @Get() findAll(@Query('activa') activa?: string, @Query('buscar') buscar?: string) { return this.service.findAll(activa === undefined ? undefined : activa === 'true', buscar); } @Get(':id') findOne(@Param('id') id: string) { return this.service.findOne(id); } @Patch(':id') update(@Param('id') id: string, @Body() dto: UpdateRutaDto) { return this.service.update(id, dto); } @Delete(':id') @HttpCode(HttpStatus.NO_CONTENT) remove(@Param('id') id: string) { this.service.remove(id); } }
