import { BookRepository } from '../../../domain/repositories/book.repository';

export class ListBooksUseCase {
  constructor(private readonly books: BookRepository) {}
  execute() {
    return this.books.listWithAuthor();
  }
}