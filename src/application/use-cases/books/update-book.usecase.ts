import { BookRepository } from '../../../domain/repositories/book.repository';
import { AuthorRepository } from '../../../domain/repositories/author.repository';
import { BookEntity } from '../../../domain/entities/book.entity';

export class UpdateBookUseCase {
  constructor(private readonly books: BookRepository, private readonly authors: AuthorRepository) {}
  async execute(id: string, data: { title?: string; year?: number; authorId?: string }): Promise<BookEntity> {
    if (data.authorId) {
      const a = await this.authors.findById(data.authorId);
      if (!a) throw new Error('Author not found');
    }
    return this.books.update(id, data);
  }
}