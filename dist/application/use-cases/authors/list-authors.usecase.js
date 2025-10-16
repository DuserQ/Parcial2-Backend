"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListAuthorsUseCase = void 0;
class ListAuthorsUseCase {
    constructor(authors) {
        this.authors = authors;
    }
    execute() {
        return this.authors.findMany();
    }
}
exports.ListAuthorsUseCase = ListAuthorsUseCase;
//# sourceMappingURL=list-authors.usecase.js.map