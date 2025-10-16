"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateBookUseCase = void 0;
class CreateBookUseCase {
    constructor(books, authors) {
        this.books = books;
        this.authors = authors;
    }
    async execute(input) {
        var _a;
        const title = (_a = input.title) === null || _a === void 0 ? void 0 : _a.trim();
        if (!title)
            throw new Error('Missing title');
        const author = await this.authors.findById(input.authorId);
        if (!author)
            throw new Error('Author not found');
        return this.books.create({ title, year: input.year, authorId: input.authorId });
    }
}
exports.CreateBookUseCase = CreateBookUseCase;
//# sourceMappingURL=create-book.usecase.js.map