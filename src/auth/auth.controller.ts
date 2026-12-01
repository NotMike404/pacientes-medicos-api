import { Body, Controller, Post } from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { AuthService } from './auth.service';
import { Public } from './decorators/public.decorator';

@ApiTags('Autenticación')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({ summary: 'Registra un nuevo usuario' })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['email', 'password', 'role'],
      properties: {
        email: {
          type: 'string',
          example: 'recepcion@clinica.com',
        },
        password: {
          type: 'string',
          example: '123456',
        },
        role: {
          type: 'string',
          enum: ['RECEPCIONISTA', 'MEDICO', 'GERENCIA'],
          example: 'RECEPCIONISTA',
        },
      },
    },
  })
  @Public()
  @Post('register')
  register(
    @Body()
    body: {
      email: string;
      password: string;
      role: Role;
    },
  ) {
    return this.authService.register(
      body.email,
      body.password,
      body.role,
    );
  }

  @ApiOperation({ summary: 'Inicia sesión y obtiene un token' })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['email', 'password'],
      properties: {
        email: {
          type: 'string',
          example: 'recepcion@clinica.com',
        },
        password: {
          type: 'string',
          example: '123456',
        },
      },
    },
  })
  @Public()
  @Post('login')
  login(
    @Body()
    body: {
      email: string;
      password: string;
    },
  ) {
    return this.authService.login(body.email, body.password);
  }
}