"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteBookUseCase = void 0;
class DeleteBookUseCase {
    constructor(books) {
        this.books = books;
    }
    execute(id) {
        return this.books.delete(id);
    }
}
exports.DeleteBookUseCase = DeleteBookUseCase;
//# sourceMappingURL=delete-book.usecase.js.map