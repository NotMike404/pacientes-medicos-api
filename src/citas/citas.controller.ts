import { Body, Controller, Get, Post } from '@nestjs/common';
import { CitasService } from './citas.service';

@Controller('citas')
export class CitasController {
  constructor(private readonly citasService: CitasService) {}

  @Post()
  create(
    @Body()
    body: {
      pacienteId: number;
      medicoId: number;
      fecha: string;
      motivo?: string;
    },
  ) {
    return this.citasService.create(body);
  }

  @Get()
  findAll() {
    return this.citasService.findAll();
  }
}