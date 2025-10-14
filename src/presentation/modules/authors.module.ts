import { Module } from '@nestjs/common';
import { AuthorsController } from '../controllers/authors.controller';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { PrismaAuthorRepository } from '../../infrastructure/repositories/prisma-author.repository';
import { PrismaBookRepository } from '../../infrastructure/repositories/prisma-book.repository';
import { CreateAuthorUseCase } from '../../application/use-cases/authors/create-author.usecase';
import { ListAuthorsUseCase } from '../../application/use-cases/authors/list-authors.usecase';
import { GetAuthorUseCase } from '../../application/use-cases/authors/get-author.usecase';
import { UpdateAuthorUseCase } from '../../application/use-cases/authors/update-author.usecase';
import { DeleteAuthorUseCase } from '../../application/use-cases/authors/delete-author.usecase';
import { GetAuthorBooksUseCase } from '../../application/use-cases/authors/get-author-books.usecase';
import { TOKENS } from '../../domain/tokens';

@Module({
  controllers: [AuthorsController],
  providers: [
    PrismaService,
    PrismaAuthorRepository,
    PrismaBookRepository,
    { provide: TOKENS.AuthorRepository, useExisting: PrismaAuthorRepository },
    { provide: TOKENS.BookRepository, useExisting: PrismaBookRepository },
    { provide: CreateAuthorUseCase, useFactory: (authors) => new CreateAuthorUseCase(authors), inject: [TOKENS.AuthorRepository] },
    { provide: ListAuthorsUseCase, useFactory: (authors) => new ListAuthorsUseCase(authors), inject: [TOKENS.AuthorRepository] },
    { provide: GetAuthorUseCase, useFactory: (authors) => new GetAuthorUseCase(authors), inject: [TOKENS.AuthorRepository] },
    { provide: UpdateAuthorUseCase, useFactory: (authors) => new UpdateAuthorUseCase(authors), inject: [TOKENS.AuthorRepository] },
    { provide: DeleteAuthorUseCase, useFactory: (authors) => new DeleteAuthorUseCase(authors), inject: [TOKENS.AuthorRepository] },
    { provide: GetAuthorBooksUseCase, useFactory: (books, authors) => new GetAuthorBooksUseCase(books, authors), inject: [TOKENS.BookRepository, TOKENS.AuthorRepository] },
  ],
})
export class AuthorsModule {}