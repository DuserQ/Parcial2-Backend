"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaAuthorRepository = void 0;
const author_entity_1 = require("../../domain/entities/author.entity");
class PrismaAuthorRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
        var _a, _b;
        const a = await this.prisma.author.create({ data: { name: data.name, birthYear: (_a = data.birthYear) !== null && _a !== void 0 ? _a : null } });
        return new author_entity_1.AuthorEntity(a.id, a.name, (_b = a.birthYear) !== null && _b !== void 0 ? _b : null);
    }
    async findById(id) {
        var _a;
        const a = await this.prisma.author.findUnique({ where: { id } });
        return a ? new author_entity_1.AuthorEntity(a.id, a.name, (_a = a.birthYear) !== null && _a !== void 0 ? _a : null) : null;
    }
    async findByName(name) {
        var _a;
        const a = await this.prisma.author.findFirst({ where: { name: { equals: name, mode: 'insensitive' } } });
        return a ? new author_entity_1.AuthorEntity(a.id, a.name, (_a = a.birthYear) !== null && _a !== void 0 ? _a : null) : null;
    }
    async findMany() {
        const list = await this.prisma.author.findMany({ orderBy: { name: 'asc' } });
        return list.map(a => { var _a; return new author_entity_1.AuthorEntity(a.id, a.name, (_a = a.birthYear) !== null && _a !== void 0 ? _a : null); });
    }
    async update(id, data) {
        var _a;
        const a = await this.prisma.author.update({ where: { id }, data });
        return new author_entity_1.AuthorEntity(a.id, a.name, (_a = a.birthYear) !== null && _a !== void 0 ? _a : null);
    }
    async delete(id) {
        await this.prisma.author.delete({ where: { id } });
    }
}
exports.PrismaAuthorRepository = PrismaAuthorRepository;
//# sourceMappingURL=prisma-author.repository.js.map