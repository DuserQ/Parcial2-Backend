import { AuthorEntity } from '../entities/author.entity';

export interface AuthorRepository {
  create(data: { name: string; birthYear?: number | null }): Promise<AuthorEntity>;
  findById(id: string): Promise<AuthorEntity | null>;
  findByName(name: string): Promise<AuthorEntity | null>;
  findMany(): Promise<AuthorEntity[]>;
  update(id: string, data: { name?: string; birthYear?: number | null }): Promise<AuthorEntity>;
  delete(id: string): Promise<void>;
}