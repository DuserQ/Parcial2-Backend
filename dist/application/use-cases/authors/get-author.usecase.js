"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAuthorUseCase = void 0;
class GetAuthorUseCase {
    constructor(authors) {
        this.authors = authors;
    }
    async execute(id) {
        const a = await this.authors.findById(id);
        if (!a)
            throw new Error('Author not found');
        return a;
    }
}
exports.GetAuthorUseCase = GetAuthorUseCase;
//# sourceMappingURL=get-author.usecase.js.map