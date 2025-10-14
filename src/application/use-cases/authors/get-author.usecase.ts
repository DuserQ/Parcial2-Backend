import { AuthorRepository } from '../../../domain/repositories/author.repository';
import { AuthorEntity } from '../../../domain/entities/author.entity';

export class GetAuthorUseCase {
  constructor(private readonly authors: AuthorRepository) {}
  async execute(id: string): Promise<AuthorEntity> {
    const a = await this.authors.findById(id);
    if (!a) throw new Error('Author not found');
    return a;
  }
}