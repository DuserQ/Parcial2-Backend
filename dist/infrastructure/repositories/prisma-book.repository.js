"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaBookRepository = void 0;
const book_entity_1 = require("../../domain/entities/book.entity");
class PrismaBookRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
        const b = await this.prisma.book.create({ data });
        return new book_entity_1.BookEntity(b.id, b.title, b.year, b.authorId);
    }
    async findById(id) {
        const b = await this.prisma.book.findUnique({ where: { id } });
        return b ? new book_entity_1.BookEntity(b.id, b.title, b.year, b.authorId) : null;
    }
    async findMany() {
        const list = await this.prisma.book.findMany({ orderBy: { createdAt: 'desc' } });
        return list.map(b => new book_entity_1.BookEntity(b.id, b.title, b.year, b.authorId));
    }
    async update(id, data) {
        const b = await this.prisma.book.update({ where: { id }, data });
        return new book_entity_1.BookEntity(b.id, b.title, b.year, b.authorId);
    }
    async delete(id) {
        await this.prisma.book.delete({ where: { id } });
    }
    async listWithAuthor() {
        const list = await this.prisma.book.findMany({ include: { author: true }, orderBy: { createdAt: 'desc' } });
        return list.map(b => { var _a; return ({ book: new book_entity_1.BookEntity(b.id, b.title, b.year, b.authorId), author: { id: b.author.id, name: b.author.name, birthYear: (_a = b.author.birthYear) !== null && _a !== void 0 ? _a : null } }); });
    }
    async getAuthorOfBook(id) {
        var _a;
        const b = await this.prisma.book.findUnique({ where: { id }, include: { author: true } });
        if (!b || !b.author)
            return null;
        return { id: b.author.id, name: b.author.name, birthYear: (_a = b.author.birthYear) !== null && _a !== void 0 ? _a : null };
    }
    async listBooksByAuthor(authorId) {
        const list = await this.prisma.book.findMany({ where: { authorId }, orderBy: { createdAt: 'desc' } });
        return list.map(b => ({ id: b.id, title: b.title, year: b.year }));
    }
}
exports.PrismaBookRepository = PrismaBookRepository;
//# sourceMappingURL=prisma-book.repository.js.map