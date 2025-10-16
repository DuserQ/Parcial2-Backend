"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthorsModule = void 0;
const common_1 = require("@nestjs/common");
const authors_controller_1 = require("../controllers/authors.controller");
const prisma_service_1 = require("../../infrastructure/users/prisma/prisma.service");
const prisma_author_repository_1 = require("../../infrastructure/repositories/prisma-author.repository");
const prisma_book_repository_1 = require("../../infrastructure/repositories/prisma-book.repository");
const create_author_usecase_1 = require("../../application/use-cases/authors/create-author.usecase");
const list_authors_usecase_1 = require("../../application/use-cases/authors/list-authors.usecase");
const get_author_usecase_1 = require("../../application/use-cases/authors/get-author.usecase");
const update_author_usecase_1 = require("../../application/use-cases/authors/update-author.usecase");
const delete_author_usecase_1 = require("../../application/use-cases/authors/delete-author.usecase");
const get_author_books_usecase_1 = require("../../application/use-cases/authors/get-author-books.usecase");
const tokens_1 = require("../../domain/tokens");
let AuthorsModule = class AuthorsModule {
};
exports.AuthorsModule = AuthorsModule;
exports.AuthorsModule = AuthorsModule = __decorate([
    (0, common_1.Module)({
        controllers: [authors_controller_1.AuthorsController],
        providers: [
            prisma_service_1.PrismaService,
            prisma_author_repository_1.PrismaAuthorRepository,
            prisma_book_repository_1.PrismaBookRepository,
            { provide: tokens_1.TOKENS.AuthorRepository, useExisting: prisma_author_repository_1.PrismaAuthorRepository },
            { provide: tokens_1.TOKENS.BookRepository, useExisting: prisma_book_repository_1.PrismaBookRepository },
            { provide: create_author_usecase_1.CreateAuthorUseCase, useFactory: (authors) => new create_author_usecase_1.CreateAuthorUseCase(authors), inject: [tokens_1.TOKENS.AuthorRepository] },
            { provide: list_authors_usecase_1.ListAuthorsUseCase, useFactory: (authors) => new list_authors_usecase_1.ListAuthorsUseCase(authors), inject: [tokens_1.TOKENS.AuthorRepository] },
            { provide: get_author_usecase_1.GetAuthorUseCase, useFactory: (authors) => new get_author_usecase_1.GetAuthorUseCase(authors), inject: [tokens_1.TOKENS.AuthorRepository] },
            { provide: update_author_usecase_1.UpdateAuthorUseCase, useFactory: (authors) => new update_author_usecase_1.UpdateAuthorUseCase(authors), inject: [tokens_1.TOKENS.AuthorRepository] },
            { provide: delete_author_usecase_1.DeleteAuthorUseCase, useFactory: (authors) => new delete_author_usecase_1.DeleteAuthorUseCase(authors), inject: [tokens_1.TOKENS.AuthorRepository] },
            { provide: get_author_books_usecase_1.GetAuthorBooksUseCase, useFactory: (books, authors) => new get_author_books_usecase_1.GetAuthorBooksUseCase(books, authors), inject: [tokens_1.TOKENS.BookRepository, tokens_1.TOKENS.AuthorRepository] },
        ],
    })
], AuthorsModule);
//# sourceMappingURL=authors.module.js.map