import { AuthorRepository } from '../../domain/repositories/author.repository';
import { PrismaService } from '@infra/users/prisma/prisma.service';
import { AuthorEntity } from '../../domain/entities/author.entity';

export class PrismaAuthorRepository implements AuthorRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: { name: string; birthYear?: number | null }): Promise<AuthorEntity> {
    const a = await this.prisma.author.create({ data: { name: data.name, birthYear: data.birthYear ?? null } });
    return new AuthorEntity(a.id, a.name, a.birthYear ?? null);
  }
  async findById(id: string): Promise<AuthorEntity | null> {
    const a = await this.prisma.author.findUnique({ where: { id } });
    return a ? new AuthorEntity(a.id, a.name, a.birthYear ?? null) : null;
  }
  async findByName(name: string): Promise<AuthorEntity | null> {
    const a = await this.prisma.author.findFirst({ where: { name: { equals: name, mode: 'insensitive' } } });
    return a ? new AuthorEntity(a.id, a.name, a.birthYear ?? null) : null;
  }
  async findMany(): Promise<AuthorEntity[]> {
    const list = await this.prisma.author.findMany({ orderBy: { name: 'asc' } });
    return list.map(a => new AuthorEntity(a.id, a.name, a.birthYear ?? null));
  }
  async update(id: string, data: { name?: string; birthYear?: number | null }): Promise<AuthorEntity> {
    const a = await this.prisma.author.update({ where: { id }, data });
    return new AuthorEntity(a.id, a.name, a.birthYear ?? null);
  }
  async delete(id: string): Promise<void> {
    await this.prisma.author.delete({ where: { id } });
  }
}