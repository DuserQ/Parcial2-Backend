"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetBookUseCase = void 0;
class GetBookUseCase {
    constructor(books) {
        this.books = books;
    }
    async execute(id) {
        const b = await this.books.findById(id);
        if (!b)
            throw new Error('Book not found');
        return b;
    }
}
exports.GetBookUseCase = GetBookUseCase;
//# sourceMappingURL=get-book.usecase.js.map