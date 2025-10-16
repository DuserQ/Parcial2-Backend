"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateAuthorUseCase = void 0;
class UpdateAuthorUseCase {
    constructor(authors) {
        this.authors = authors;
    }
    async execute(id, data) {
        if (data.name) {
            const exists = await this.authors.findByName(data.name.toLowerCase());
            if (exists && exists.id != id)
                throw new Error('Author already exists');
        }
        return this.authors.update(id, data);
    }
}
exports.UpdateAuthorUseCase = UpdateAuthorUseCase;
//# sourceMappingURL=update-author.usecase.js.map