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
exports.AuthorsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const create_author_dto_1 = require("../../application/dtos/create-author.dto");
const update_author_dto_1 = require("../../application/dtos/update-author.dto");
const create_author_usecase_1 = require("../../application/use-cases/authors/create-author.usecase");
const list_authors_usecase_1 = require("../../application/use-cases/authors/list-authors.usecase");
const get_author_usecase_1 = require("../../application/use-cases/authors/get-author.usecase");
const update_author_usecase_1 = require("../../application/use-cases/authors/update-author.usecase");
const delete_author_usecase_1 = require("../../application/use-cases/authors/delete-author.usecase");
const get_author_books_usecase_1 = require("../../application/use-cases/authors/get-author-books.usecase");
let AuthorsController = class AuthorsController {
    constructor(createAuthor, listAuthors, getAuthor, updateAuthor, deleteAuthor, getAuthorBooks) {
        this.createAuthor = createAuthor;
        this.listAuthors = listAuthors;
        this.getAuthor = getAuthor;
        this.updateAuthor = updateAuthor;
        this.deleteAuthor = deleteAuthor;
        this.getAuthorBooks = getAuthorBooks;
    }
    list() {
        return this.listAuthors.execute();
    }
    create(dto) {
        return this.createAuthor.execute(dto);
    }
    get(id) {
        return this.getAuthor.execute(id);
    }
    update(id, dto) {
        return this.updateAuthor.execute(id, dto);
    }
    remove(id) {
        return this.deleteAuthor.execute(id);
    }
    listBooks(id) {
        return this.getAuthorBooks.execute(id);
    }
};
exports.AuthorsController = AuthorsController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'List authors' }),
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AuthorsController.prototype, "list", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Create author' }),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_author_dto_1.CreateAuthorDto]),
    __metadata("design:returntype", void 0)
], AuthorsController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get author by id' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AuthorsController.prototype, "get", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update author by id' }),
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_author_dto_1.UpdateAuthorDto]),
    __metadata("design:returntype", void 0)
], AuthorsController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Delete author by id' }),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AuthorsController.prototype, "remove", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'List books of an author' }),
    (0, common_1.Get)(':id/books'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AuthorsController.prototype, "listBooks", null);
exports.AuthorsController = AuthorsController = __decorate([
    (0, swagger_1.ApiTags)('authors'),
    (0, common_1.Controller)('authors'),
    __metadata("design:paramtypes", [create_author_usecase_1.CreateAuthorUseCase,
        list_authors_usecase_1.ListAuthorsUseCase,
        get_author_usecase_1.GetAuthorUseCase,
        update_author_usecase_1.UpdateAuthorUseCase,
        delete_author_usecase_1.DeleteAuthorUseCase,
        get_author_books_usecase_1.GetAuthorBooksUseCase])
], AuthorsController);
//# sourceMappingURL=authors.controller.js.map