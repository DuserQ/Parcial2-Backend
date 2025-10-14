import { BookRepository } from '../../../domain/repositories/book.repository';
import { AuthorRepository } from '../../../domain/repositories/author.repository';

export class GetAuthorBooksUseCase {
  constructor(private readonly books: BookRepository, private readonly authors: AuthorRepository) {}
  async execute(authorId: string) {
    const author = await this.authors.findById(authorId);
    if (!author) throw new Error('Author not found');
    const books = await this.books.listBooksByAuthor(authorId);
    return { authorId, books };
  }
}