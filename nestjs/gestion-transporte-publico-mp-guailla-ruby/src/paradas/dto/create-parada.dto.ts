import { IsBoolean, IsOptional, IsString, Length } from 'class-validator';
export class CreateParadaDto { @IsString() @Length(2, 20) codigo: string; @IsString() @Length(3, 80) nombre: string; @IsString() @Length(3, 120) direccion: string; @IsOptional() @IsBoolean() activa?: boolean; }
