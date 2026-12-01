import { ApiProperty } from '@nestjs/swagger';
import {
  IsDateString,
  IsEmail,
  IsNotEmpty,
  IsString,
} from 'class-validator';

export class CreatePacienteDto {
  @ApiProperty({
    example: 'Ana Sofía',
    description: 'Nombre del paciente',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  nombre: string;

  @ApiProperty({
    example: 'Martínez López',
    description: 'Apellidos del paciente',
  })
  @IsString()
  @IsNotEmpty({ message: 'Los apellidos son obligatorios' })
  apellidos: string;

  @ApiProperty({
    example: 'Femenino',
    description: 'Sexo del paciente',
  })
  @IsString()
  @IsNotEmpty({ message: 'El sexo es obligatorio' })
  sexo: string;

  @ApiProperty({
    example: '5551234567',
    description: 'Número telefónico del paciente',
  })
  @IsString()
  @IsNotEmpty({ message: 'El teléfono es obligatorio' })
  telefono: string;

  @ApiProperty({
    example: 'Av. Reforma 100, Ciudad de México',
    description: 'Dirección del paciente',
  })
  @IsString()
  @IsNotEmpty({ message: 'La dirección es obligatoria' })
  direccion: string;

  @ApiProperty({
    example: 'ana.martinez@example.com',
    description: 'Correo electrónico del paciente',
  })
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  email: string;

  @ApiProperty({
    example: '1990-05-15',
    description: 'Fecha de nacimiento del paciente',
  })
  @IsDateString({}, { message: 'La fecha debe ser válida' })
  fecha_nacimiento: string;
}