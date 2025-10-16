import { Injectable } from '@nestjs/common';
import { UserRepositoryPort } from '../../../core/domain/users/user.repository.port';
import { User } from '../../../core/domain/users/user.entity';
import { PrismaService } from '@infra/users/prisma/prisma.service';
@Injectable()
export class PrismaUserRepository implements UserRepositoryPort {
  constructor(private readonly prisma: PrismaService) {}

  async save(user: User): Promise<User> {
    const saved = await this.prisma.user.upsert({
      where: { id: user.id },
      update: { name: user.name, email: user.email },
      create: { id: user.id, name: user.name, email: user.email },
    });
    return new User(saved.id, saved.name, saved.email);
  }

  async findById(id: string): Promise<User | null> {
    const found = await this.prisma.user.findUnique({ where: { id } });
    return found ? new User(found.id, found.name, found.email) : null;
  }

  async findAll(): Promise<User[]> {
    const rows = await this.prisma.user.findMany();
    return rows.map(r => new User(r.id, r.name, r.email));
  }

  async existsByEmail(email: string): Promise<boolean> {
    const count = await this.prisma.user.count({ where: { email } });
    return count > 0;
  }
}