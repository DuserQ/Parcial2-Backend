import { BookRepository } from '../../../domain/repositories/book.repository';

export class GetBookAuthorUseCase {
  constructor(private readonly books: BookRepository) {}
  async execute(id: string) {
    const author = await this.books.getAuthorOfBook(id);
    if (!author) throw new Error('Not found');
    return { bookId: id, author };
  }
}