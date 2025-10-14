import { BookEntity } from '../entities/book.entity';

export interface BookRepository {
  create(data: { title: string; year: number; authorId: string }): Promise<BookEntity>;
  findById(id: string): Promise<BookEntity | null>;
  findMany(): Promise<BookEntity[]>;
  update(id: string, data: { title?: string; year?: number; authorId?: string }): Promise<BookEntity>;
  delete(id: string): Promise<void>;
  listWithAuthor(): Promise<Array<{ book: BookEntity; author: { id: string; name: string; birthYear?: number | null } }>>;
  getAuthorOfBook(id: string): Promise<{ id: string; name: string; birthYear?: number | null } | null>;
  listBooksByAuthor(authorId: string): Promise<Array<{ id: string; title: string; year: number }>>;
}