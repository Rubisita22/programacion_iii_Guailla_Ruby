import { IsBoolean, IsInt, IsOptional, IsString, Length, Max, Min } from 'class-validator';

export class CreateBusDto {
  @IsString() @Length(3, 20) placa: string;
  @IsString() @Length(2, 40) marca: string;
  @IsString() @Length(2, 40) modelo: string;
  @IsInt() @Min(2000) @Max(2100) anio: number;
  @IsInt() @Min(1) capacidad: number;
  @IsOptional() @IsBoolean() operativo?: boolean;
}
