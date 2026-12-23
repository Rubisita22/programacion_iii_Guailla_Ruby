import { IsBoolean, IsEmail, IsOptional, IsString, Length, Matches } from 'class-validator';

export class CreateConductorDto {
  @IsString() @Length(3, 50) nombre: string;
  @IsString() @Matches(/^\d{6,15}$/) documento: string;
  @IsEmail() correo: string;
  @IsString() @Length(5, 20) licencia: string;
  @IsOptional() @IsBoolean() activo?: boolean;
}
