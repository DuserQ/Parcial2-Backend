"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListBooksUseCase = void 0;
class ListBooksUseCase {
    constructor(books) {
        this.books = books;
    }
    execute() {
        return this.books.listWithAuthor();
    }
}
exports.ListBooksUseCase = ListBooksUseCase;
//# sourceMappingURL=list-books.usecase.js.map