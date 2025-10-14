import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateBookDto } from '../../application/dtos/create-book.dto';
import { UpdateBookDto } from '../../application/dtos/update-book.dto';
import { CreateBookUseCase } from '../../application/use-cases/books/create-book.usecase';
import { ListBooksUseCase } from '../../application/use-cases/books/list-books.usecase';
import { GetBookUseCase } from '../../application/use-cases/books/get-book.usecase';
import { UpdateBookUseCase } from '../../application/use-cases/books/update-book.usecase';
import { DeleteBookUseCase } from '../../application/use-cases/books/delete-book.usecase';
import { GetBookAuthorUseCase } from '../../application/use-cases/books/get-book-author.usecase';

@ApiTags('books')
@Controller('books')
export class BooksController {
  constructor(
    private readonly createBook: CreateBookUseCase,
    private readonly listBooks: ListBooksUseCase,
    private readonly getBook: GetBookUseCase,
    private readonly updateBook: UpdateBookUseCase,
    private readonly deleteBook: DeleteBookUseCase,
    private readonly getBookAuthor: GetBookAuthorUseCase,
  ) {}

  @ApiOperation({ summary: 'List books with author info' })
  @Get()
  list() {
    return this.listBooks.execute();
  }

  @ApiOperation({ summary: 'Create book' })
  @Post()
  create(@Body() dto: CreateBookDto) {
    return this.createBook.execute(dto);
  }

  @ApiOperation({ summary: 'Get book by id' })
  @Get(':id')
  get(@Param('id') id: string) {
    return this.getBook.execute(id);
  }

  @ApiOperation({ summary: 'Update book by id' })
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateBookDto) {
    return this.updateBook.execute(id, dto);
  }

  @ApiOperation({ summary: 'Delete book by id' })
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deleteBook.execute(id);
  }

  @ApiOperation({ summary: 'Get author of a given book' })
  @Get(':id/author')
  author(@Param('id') id: string) {
    return this.getBookAuthor.execute(id);
  }
}