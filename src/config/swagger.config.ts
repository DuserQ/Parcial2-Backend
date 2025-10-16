import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export function setupSwagger(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle('Clean Nest API')
    .setDescription('Documentación de la API')
    .setVersion('1.0.0')
    // agrega .addServer() si usas prefijos o URLs públicas
    // .addServer('/api')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      'bearer', // nombre del esquema para @ApiBearerAuth('bearer')
    )
    .build();

  const document = SwaggerModule.createDocument(app, config, {
    // include: [YourModule] // opcional: limitar módulos
    deepScanRoutes: true,   // útil si tienes rutas decoradas en submódulos
  });

  SwaggerModule.setup('docs', app, document, {
    jsonDocumentUrl: 'docs/json', // /docs/json devuelve el JSON del spec
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
    },
    customSiteTitle: 'Clean Nest — Swagger',
  });
}
