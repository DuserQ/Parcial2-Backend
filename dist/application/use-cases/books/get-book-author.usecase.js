"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetBookAuthorUseCase = void 0;
class GetBookAuthorUseCase {
    constructor(books) {
        this.books = books;
    }
    async execute(id) {
        const author = await this.books.getAuthorOfBook(id);
        if (!author)
            throw new Error('Not found');
        return { bookId: id, author };
    }
}
exports.GetBookAuthorUseCase = GetBookAuthorUseCase;
//# sourceMappingURL=get-book-author.usecase.js.map