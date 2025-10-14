import { AuthorRepository } from '../../../domain/repositories/author.repository';

export class DeleteAuthorUseCase {
  constructor(private readonly authors: AuthorRepository) {}
  async execute(id: string): Promise<void> {
    return this.authors.delete(id);
  }
}