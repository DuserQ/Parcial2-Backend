"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteAuthorUseCase = void 0;
class DeleteAuthorUseCase {
    constructor(authors) {
        this.authors = authors;
    }
    async execute(id) {
        return this.authors.delete(id);
    }
}
exports.DeleteAuthorUseCase = DeleteAuthorUseCase;
//# sourceMappingURL=delete-author.usecase.js.map