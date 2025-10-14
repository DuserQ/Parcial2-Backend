import { BookRepository } from '../../../domain/repositories/book.repository';

export class DeleteBookUseCase {
  constructor(private readonly books: BookRepository) {}
  execute(id: string): Promise<void> {
    return this.books.delete(id);
  }
}