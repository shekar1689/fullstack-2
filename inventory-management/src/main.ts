import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import './trace';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS if needed
  app.enableCors();

  // Swagger Configuration
  const config = new DocumentBuilder()
    .setTitle('Inventory Management System API')
    .setDescription('API documentation')
    .setVersion('1.0')
    .addBearerAuth() // Enable JWT Authorization in Swagger
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // Swagger available at /api

  // Start the server
  await app.listen(3000);
}
bootstrap();
