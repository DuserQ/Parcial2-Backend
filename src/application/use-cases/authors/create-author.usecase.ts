import { AuthorRepository } from '../../../domain/repositories/author.repository';
import { AuthorEntity } from '../../../domain/entities/author.entity';

export class CreateAuthorUseCase {
  constructor(private readonly authors: AuthorRepository) {}

  async execute(input: { name: string; birthYear?: number | null }): Promise<AuthorEntity> {
    const name = input.name?.trim();
    if (!name) throw new Error('Missing author name');
    const exists = await this.authors.findByName(name.toLowerCase());
    if (exists) throw new Error('Author already exists');
    return this.authors.create({ name, birthYear: input.birthYear ?? null });
  }
}