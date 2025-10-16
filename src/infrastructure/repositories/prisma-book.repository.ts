import { BookRepository } from '../../domain/repositories/book.repository';
import { PrismaService } from '@infra/users/prisma/prisma.service';
import { BookEntity } from '../../domain/entities/book.entity';

export class PrismaBookRepository implements BookRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: { title: string; year: number; authorId: string }): Promise<BookEntity> {
    const b = await this.prisma.book.create({ data });
    return new BookEntity(b.id, b.title, b.year, b.authorId);
  }
  async findById(id: string): Promise<BookEntity | null> {
    const b = await this.prisma.book.findUnique({ where: { id } });
    return b ? new BookEntity(b.id, b.title, b.year, b.authorId) : null;
  }
  async findMany(): Promise<BookEntity[]> {
    const list = await this.prisma.book.findMany({ orderBy: { createdAt: 'desc' } });
    return list.map(b => new BookEntity(b.id, b.title, b.year, b.authorId));
  }
  async update(id: string, data: { title?: string; year?: number; authorId?: string }): Promise<BookEntity> {
    const b = await this.prisma.book.update({ where: { id }, data });
    return new BookEntity(b.id, b.title, b.year, b.authorId);
  }
  async delete(id: string): Promise<void> {
    await this.prisma.book.delete({ where: { id } });
  }
  async listWithAuthor() {
    const list = await this.prisma.book.findMany({ include: { author: true }, orderBy: { createdAt: 'desc' } });
    return list.map(b => ({ book: new BookEntity(b.id, b.title, b.year, b.authorId), author: { id: b.author.id, name: b.author.name, birthYear: b.author.birthYear ?? null } }));
  }
  async getAuthorOfBook(id: string) {
    const b = await this.prisma.book.findUnique({ where: { id }, include: { author: true } });
    if (!b || !b.author) return null;
    return { id: b.author.id, name: b.author.name, birthYear: b.author.birthYear ?? null };
  }
  async listBooksByAuthor(authorId: string) {
    const list = await this.prisma.book.findMany({ where: { authorId }, orderBy: { createdAt: 'desc' } });
    return list.map(b => ({ id: b.id, title: b.title, year: b.year }));
  }
}