import { AuthorRepository } from '../../../domain/repositories/author.repository';
import { AuthorEntity } from '../../../domain/entities/author.entity';

export class ListAuthorsUseCase {
  constructor(private readonly authors: AuthorRepository) {}
  execute(): Promise<AuthorEntity[]> {
    return this.authors.findMany();
  }
}