"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupSwagger = setupSwagger;
const swagger_1 = require("@nestjs/swagger");
function setupSwagger(app) {
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Clean Nest API')
        .setDescription('Documentación de la API')
        .setVersion('1.0.0')
        .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }, 'bearer')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config, {
        deepScanRoutes: true,
    });
    swagger_1.SwaggerModule.setup('docs', app, document, {
        jsonDocumentUrl: 'docs/json',
        swaggerOptions: {
            persistAuthorization: true,
            displayRequestDuration: true,
        },
        customSiteTitle: 'Clean Nest — Swagger',
    });
}
//# sourceMappingURL=swagger.config.js.map