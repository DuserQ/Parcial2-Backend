"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateBookUseCase = void 0;
class UpdateBookUseCase {
    constructor(books, authors) {
        this.books = books;
        this.authors = authors;
    }
    async execute(id, data) {
        if (data.authorId) {
            const a = await this.authors.findById(data.authorId);
            if (!a)
                throw new Error('Author not found');
        }
        return this.books.update(id, data);
    }
}
exports.UpdateBookUseCase = UpdateBookUseCase;
//# sourceMappingURL=update-book.usecase.js.map