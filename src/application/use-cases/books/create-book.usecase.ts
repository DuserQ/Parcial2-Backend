import { BookRepository } from '../../../domain/repositories/book.repository';
import { AuthorRepository } from '../../../domain/repositories/author.repository';
import { BookEntity } from '../../../domain/entities/book.entity';

export class CreateBookUseCase {
  constructor(private readonly books: BookRepository, private readonly authors: AuthorRepository) {}

  async execute(input: { title: string; year: number; authorId: string }): Promise<BookEntity> {
    const title = input.title?.trim();
    if (!title) throw new Error('Missing title');
    const author = await this.authors.findById(input.authorId);
    if (!author) throw new Error('Author not found');
    return this.books.create({ title, year: input.year, authorId: input.authorId });
  }
}