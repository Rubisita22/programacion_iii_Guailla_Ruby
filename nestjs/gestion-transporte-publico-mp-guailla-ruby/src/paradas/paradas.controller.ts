import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query } from '@nestjs/common';
import { ParadasService } from './paradas.service';
import { CreateParadaDto } from './dto/create-parada.dto';
import { UpdateParadaDto } from './dto/update-parada.dto';
@Controller('paradas')
export class ParadasController { constructor(private readonly service: ParadasService) {} @Post() create(@Body() dto: CreateParadaDto) { return this.service.create(dto); } @Get() findAll(@Query('activa') activa?: string) { return this.service.findAll(activa === undefined ? undefined : activa === 'true'); } @Get(':id') findOne(@Param('id') id: string) { return this.service.findOne(id); } @Patch(':id') update(@Param('id') id: string, @Body() dto: UpdateParadaDto) { return this.service.update(id, dto); } @Delete(':id') @HttpCode(HttpStatus.NO_CONTENT) remove(@Param('id') id: string) { this.service.remove(id); } }
