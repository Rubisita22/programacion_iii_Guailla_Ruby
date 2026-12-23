import { IsBoolean, IsInt, IsOptional, IsString, Length, Min } from 'class-validator';
export class CreateRutaDto {
  @IsString() @Length(2, 20) codigo: string;
  @IsString() @Length(3, 60) nombre: string;
  @IsString() @Length(2, 60) origen: string;
  @IsString() @Length(2, 60) destino: string;
  @IsInt() @Min(1) distanciaKm: number;
  @IsOptional() @IsBoolean() activa?: boolean;
}
