"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BooksController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const create_book_dto_1 = require("../../application/dtos/create-book.dto");
const update_book_dto_1 = require("../../application/dtos/update-book.dto");
const create_book_usecase_1 = require("../../application/use-cases/books/create-book.usecase");
const list_books_usecase_1 = require("../../application/use-cases/books/list-books.usecase");
const get_book_usecase_1 = require("../../application/use-cases/books/get-book.usecase");
const update_book_usecase_1 = require("../../application/use-cases/books/update-book.usecase");
const delete_book_usecase_1 = require("../../application/use-cases/books/delete-book.usecase");
const get_book_author_usecase_1 = require("../../application/use-cases/books/get-book-author.usecase");
let BooksController = class BooksController {
    constructor(createBook, listBooks, getBook, updateBook, deleteBook, getBookAuthor) {
        this.createBook = createBook;
        this.listBooks = listBooks;
        this.getBook = getBook;
        this.updateBook = updateBook;
        this.deleteBook = deleteBook;
        this.getBookAuthor = getBookAuthor;
    }
    list() {
        return this.listBooks.execute();
    }
    create(dto) {
        return this.createBook.execute(dto);
    }
    get(id) {
        return this.getBook.execute(id);
    }
    update(id, dto) {
        return this.updateBook.execute(id, dto);
    }
    remove(id) {
        return this.deleteBook.execute(id);
    }
    author(id) {
        return this.getBookAuthor.execute(id);
    }
};
exports.BooksController = BooksController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'List books with author info' }),
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "list", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Create book' }),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_book_dto_1.CreateBookDto]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get book by id' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "get", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update book by id' }),
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_book_dto_1.UpdateBookDto]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Delete book by id' }),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "remove", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get author of a given book' }),
    (0, common_1.Get)(':id/author'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "author", null);
exports.BooksController = BooksController = __decorate([
    (0, swagger_1.ApiTags)('books'),
    (0, common_1.Controller)('books'),
    __metadata("design:paramtypes", [create_book_usecase_1.CreateBookUseCase,
        list_books_usecase_1.ListBooksUseCase,
        get_book_usecase_1.GetBookUseCase,
        update_book_usecase_1.UpdateBookUseCase,
        delete_book_usecase_1.DeleteBookUseCase,
        get_book_author_usecase_1.GetBookAuthorUseCase])
], BooksController);
//# sourceMappingURL=books.controller.js.map