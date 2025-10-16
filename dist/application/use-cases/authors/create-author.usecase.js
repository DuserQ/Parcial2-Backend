"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateAuthorUseCase = void 0;
class CreateAuthorUseCase {
    constructor(authors) {
        this.authors = authors;
    }
    async execute(input) {
        var _a, _b;
        const name = (_a = input.name) === null || _a === void 0 ? void 0 : _a.trim();
        if (!name)
            throw new Error('Missing author name');
        const exists = await this.authors.findByName(name.toLowerCase());
        if (exists)
            throw new Error('Author already exists');
        return this.authors.create({ name, birthYear: (_b = input.birthYear) !== null && _b !== void 0 ? _b : null });
    }
}
exports.CreateAuthorUseCase = CreateAuthorUseCase;
//# sourceMappingURL=create-author.usecase.js.map