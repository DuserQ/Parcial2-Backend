import { AuthorRepository } from '../../../domain/repositories/author.repository';
import { AuthorEntity } from '../../../domain/entities/author.entity';

export class UpdateAuthorUseCase {
  constructor(private readonly authors: AuthorRepository) {}
  async execute(id: string, data: { name?: string; birthYear?: number | null }): Promise<AuthorEntity> {
    if (data.name) {
      const exists = await this.authors.findByName(data.name.toLowerCase());
      if (exists && exists.id != id) throw new Error('Author already exists');
    }
    return this.authors.update(id, data);
  }
}