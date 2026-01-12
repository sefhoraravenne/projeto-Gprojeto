import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  console.log('🚀 [Main] Iniciando aplicação NestJS...');
  console.log('🚀 [Main] Ambiente:', process.env.NODE_ENV || 'development');
  console.log('🚀 [Main] Porta:', process.env.PORT || 3000);
  
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  console.log('✅ [Main] Aplicação NestJS criada');

  // Servir arquivos estáticos da pasta uploads
  const uploadsPath = join(__dirname, '..', 'uploads');
  console.log('📁 [Main] Servindo arquivos estáticos de:', uploadsPath);
  app.useStaticAssets(uploadsPath, {
    prefix: '/uploads',
  });

  // Security
  app.use(helmet());
  console.log('🔒 [Main] Helmet configurado');

  // CORS
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:4200';
  console.log('🌐 [Main] CORS configurado para:', frontendUrl);
  app.enableCors({
    origin: frontendUrl,
    credentials: true,
  });

  // Global prefix
  app.setGlobalPrefix('api');
  console.log('🔗 [Main] Prefixo global: /api');

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Global exception filter
  app.useGlobalFilters(new HttpExceptionFilter());

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Gerenciador de Projetos API')
    .setDescription('API REST para gerenciamento de projetos, clientes e colaboradores')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'bearerAuth',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`🚀 [Main] Aplicação rodando em: http://localhost:${port}/api`);
  console.log(`📚 [Main] Swagger disponível em: http://localhost:${port}/api`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('✅ [Main] Backend pronto para receber requisições!');
}

bootstrap();

