"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BooksModule = void 0;
const common_1 = require("@nestjs/common");
const books_controller_1 = require("../controllers/books.controller");
const prisma_service_1 = require("../../infrastructure/users/prisma/prisma.service");
const prisma_book_repository_1 = require("../../infrastructure/repositories/prisma-book.repository");
const prisma_author_repository_1 = require("../../infrastructure/repositories/prisma-author.repository");
const create_book_usecase_1 = require("../../application/use-cases/books/create-book.usecase");
const list_books_usecase_1 = require("../../application/use-cases/books/list-books.usecase");
const get_book_usecase_1 = require("../../application/use-cases/books/get-book.usecase");
const update_book_usecase_1 = require("../../application/use-cases/books/update-book.usecase");
const delete_book_usecase_1 = require("../../application/use-cases/books/delete-book.usecase");
const get_book_author_usecase_1 = require("../../application/use-cases/books/get-book-author.usecase");
const tokens_1 = require("../../domain/tokens");
let BooksModule = class BooksModule {
};
exports.BooksModule = BooksModule;
exports.BooksModule = BooksModule = __decorate([
    (0, common_1.Module)({
        controllers: [books_controller_1.BooksController],
        providers: [
            prisma_service_1.PrismaService,
            prisma_book_repository_1.PrismaBookRepository,
            prisma_author_repository_1.PrismaAuthorRepository,
            { provide: tokens_1.TOKENS.BookRepository, useExisting: prisma_book_repository_1.PrismaBookRepository },
            { provide: tokens_1.TOKENS.AuthorRepository, useExisting: prisma_author_repository_1.PrismaAuthorRepository },
            { provide: create_book_usecase_1.CreateBookUseCase, useFactory: (books, authors) => new create_book_usecase_1.CreateBookUseCase(books, authors), inject: [tokens_1.TOKENS.BookRepository, tokens_1.TOKENS.AuthorRepository] },
            { provide: list_books_usecase_1.ListBooksUseCase, useFactory: (books) => new list_books_usecase_1.ListBooksUseCase(books), inject: [tokens_1.TOKENS.BookRepository] },
            { provide: get_book_usecase_1.GetBookUseCase, useFactory: (books) => new get_book_usecase_1.GetBookUseCase(books), inject: [tokens_1.TOKENS.BookRepository] },
            { provide: update_book_usecase_1.UpdateBookUseCase, useFactory: (books, authors) => new update_book_usecase_1.UpdateBookUseCase(books, authors), inject: [tokens_1.TOKENS.BookRepository, tokens_1.TOKENS.AuthorRepository] },
            { provide: delete_book_usecase_1.DeleteBookUseCase, useFactory: (books) => new delete_book_usecase_1.DeleteBookUseCase(books), inject: [tokens_1.TOKENS.BookRepository] },
            { provide: get_book_author_usecase_1.GetBookAuthorUseCase, useFactory: (books) => new get_book_author_usecase_1.GetBookAuthorUseCase(books), inject: [tokens_1.TOKENS.BookRepository] },
        ],
    })
], BooksModule);
//# sourceMappingURL=books.module.js.map