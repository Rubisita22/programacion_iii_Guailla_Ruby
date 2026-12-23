import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query } from '@nestjs/common';
import { BusesService } from './buses.service';
import { CreateBusDto } from './dto/create-bus.dto';
import { UpdateBusDto } from './dto/update-bus.dto';

@Controller('buses')
export class BusesController {
  constructor(private readonly busesService: BusesService) {}
  @Post() create(@Body() dto: CreateBusDto) { return this.busesService.create(dto); }
  @Get() findAll(@Query('operativo') operativo?: string, @Query('marca') marca?: string) { return this.busesService.findAll(operativo === undefined ? undefined : operativo === 'true', marca); }
  @Get(':id') findOne(@Param('id') id: string) { return this.busesService.findOne(id); }
  @Patch(':id') update(@Param('id') id: string, @Body() dto: UpdateBusDto) { return this.busesService.update(id, dto); }
  @Delete(':id') @HttpCode(HttpStatus.NO_CONTENT) remove(@Param('id') id: string) { this.busesService.remove(id); }
}
