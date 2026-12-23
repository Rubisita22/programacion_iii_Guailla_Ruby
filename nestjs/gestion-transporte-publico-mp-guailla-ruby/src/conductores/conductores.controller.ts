import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query } from '@nestjs/common';
import { ConductoresService } from './conductores.service';
import { CreateConductorDto } from './dto/create-conductor.dto';
import { UpdateConductorDto } from './dto/update-conductor.dto';

@Controller('conductores')
export class ConductoresController {
  constructor(private readonly service: ConductoresService) {}
  @Post() create(@Body() dto: CreateConductorDto) { return this.service.create(dto); }
  @Get() findAll(@Query('activo') activo?: string) { return this.service.findAll(activo === undefined ? undefined : activo === 'true'); }
  @Get(':id') findOne(@Param('id') id: string) { return this.service.findOne(id); }
  @Patch(':id') update(@Param('id') id: string, @Body() dto: UpdateConductorDto) { return this.service.update(id, dto); }
  @Delete(':id') @HttpCode(HttpStatus.NO_CONTENT) remove(@Param('id') id: string) { this.service.remove(id); }
}
