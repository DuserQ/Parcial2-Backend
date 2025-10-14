import { BookRepository } from '../../../domain/repositories/book.repository';
import { BookEntity } from '../../../domain/entities/book.entity';

export class GetBookUseCase {
  constructor(private readonly books: BookRepository) {}
  async execute(id: string): Promise<BookEntity> {
    const b = await this.books.findById(id);
    if (!b) throw new Error('Book not found');
    return b;
  }
}