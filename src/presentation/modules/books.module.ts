import { Module } from '@nestjs/common';
import { BooksController } from '../controllers/books.controller';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { PrismaBookRepository } from '../../infrastructure/repositories/prisma-book.repository';
import { PrismaAuthorRepository } from '../../infrastructure/repositories/prisma-author.repository';
import { CreateBookUseCase } from '../../application/use-cases/books/create-book.usecase';
import { ListBooksUseCase } from '../../application/use-cases/books/list-books.usecase';
import { GetBookUseCase } from '../../application/use-cases/books/get-book.usecase';
import { UpdateBookUseCase } from '../../application/use-cases/books/update-book.usecase';
import { DeleteBookUseCase } from '../../application/use-cases/books/delete-book.usecase';
import { GetBookAuthorUseCase } from '../../application/use-cases/books/get-book-author.usecase';
import { TOKENS } from '../../domain/tokens';

@Module({
  controllers: [BooksController],
  providers: [
    PrismaService,
    PrismaBookRepository,
    PrismaAuthorRepository,
    { provide: TOKENS.BookRepository, useExisting: PrismaBookRepository },
    { provide: TOKENS.AuthorRepository, useExisting: PrismaAuthorRepository },
    { provide: CreateBookUseCase, useFactory: (books, authors) => new CreateBookUseCase(books, authors), inject: [TOKENS.BookRepository, TOKENS.AuthorRepository] },
    { provide: ListBooksUseCase, useFactory: (books) => new ListBooksUseCase(books), inject: [TOKENS.BookRepository] },
    { provide: GetBookUseCase, useFactory: (books) => new GetBookUseCase(books), inject: [TOKENS.BookRepository] },
    { provide: UpdateBookUseCase, useFactory: (books, authors) => new UpdateBookUseCase(books, authors), inject: [TOKENS.BookRepository, TOKENS.AuthorRepository] },
    { provide: DeleteBookUseCase, useFactory: (books) => new DeleteBookUseCase(books), inject: [TOKENS.BookRepository] },
    { provide: GetBookAuthorUseCase, useFactory: (books) => new GetBookAuthorUseCase(books), inject: [TOKENS.BookRepository] },
  ],
})
export class BooksModule {}