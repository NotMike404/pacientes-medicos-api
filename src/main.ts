import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';  // Activa la validación de todos los DTOs.
import { PrismaExceptionFilter } from './prisma/prisma-exception.filter'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { LoggingInterceptor } from './common/logging.interceptor';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalInterceptors(new LoggingInterceptor());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Descarta cualquier campo del body que no esté declarado en el DTO, en vez de dejarlo pasar silenciosamente.
      transform: true, // Convierte automáticamente el body plano a una instancia de la clase DTO antes de que llegue al Controller.
      forbidNonWhitelisted: true, // En vez de dejar pasar whitelist silenciosamente, rechaza la petición con 400 Bad Request.
    }),
  );
app.useGlobalFilters(new PrismaExceptionFilter())

  const document = new DocumentBuilder()
    .setTitle('Clínica Salud Integral')
    .setDescription('API de la clínica, migrada a NestJS')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const swagger = SwaggerModule.createDocument(app, document);
    SwaggerModule.setup('api/docs', app, swagger);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') ?? 3000;
  
  await app.listen(port);
}

void bootstrap();