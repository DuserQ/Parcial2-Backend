import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthorsModule } from './presentation/modules/authors.module';
import { BooksModule } from './presentation/modules/books.module';
import { HealthController } from './presentation/controllers/health.controller';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), AuthorsModule, BooksModule],
  controllers: [HealthController],
})
export class AppModule {}
