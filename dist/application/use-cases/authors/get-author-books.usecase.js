"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAuthorBooksUseCase = void 0;
class GetAuthorBooksUseCase {
    constructor(books, authors) {
        this.books = books;
        this.authors = authors;
    }
    async execute(authorId) {
        const author = await this.authors.findById(authorId);
        if (!author)
            throw new Error('Author not found');
        const books = await this.books.listBooksByAuthor(authorId);
        return { authorId, books };
    }
}
exports.GetAuthorBooksUseCase = GetAuthorBooksUseCase;
//# sourceMappingURL=get-author-books.usecase.js.map