import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateCitaDto {
  @ApiProperty({
    example: 1,
    description: 'ID del paciente que tendrá la cita',
  })
  @IsInt()
  @IsNotEmpty()
  pacienteId: number;

  @ApiProperty({
    example: 1,
    description: 'ID del médico asignado a la cita',
  })
  @IsInt()
  @IsNotEmpty()
  medicoId: number;

  @ApiProperty({
    example: '2026-12-01T10:00:00.000Z',
    description: 'Fecha y hora de la cita en formato ISO-8601',
  })
  @IsDateString()
  @IsNotEmpty()
  fecha: string;

  @ApiPropertyOptional({
    example: 'Consulta general',
    description: 'Motivo de la cita',
  })
  @IsOptional()
  @IsString()
  motivo?: string;
}