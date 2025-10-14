import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateAuthorDto } from '../../application/dtos/create-author.dto';
import { UpdateAuthorDto } from '../../application/dtos/update-author.dto';
import { CreateAuthorUseCase } from '../../application/use-cases/authors/create-author.usecase';
import { ListAuthorsUseCase } from '../../application/use-cases/authors/list-authors.usecase';
import { GetAuthorUseCase } from '../../application/use-cases/authors/get-author.usecase';
import { UpdateAuthorUseCase } from '../../application/use-cases/authors/update-author.usecase';
import { DeleteAuthorUseCase } from '../../application/use-cases/authors/delete-author.usecase';
import { GetAuthorBooksUseCase } from '../../application/use-cases/authors/get-author-books.usecase';

@ApiTags('authors')
@Controller('authors')
export class AuthorsController {
  constructor(
    private readonly createAuthor: CreateAuthorUseCase,
    private readonly listAuthors: ListAuthorsUseCase,
    private readonly getAuthor: GetAuthorUseCase,
    private readonly updateAuthor: UpdateAuthorUseCase,
    private readonly deleteAuthor: DeleteAuthorUseCase,
    private readonly getAuthorBooks: GetAuthorBooksUseCase,
  ) {}

  @ApiOperation({ summary: 'List authors' })
  @Get()
  list() {
    return this.listAuthors.execute();
  }

  @ApiOperation({ summary: 'Create author' })
  @Post()
  create(@Body() dto: CreateAuthorDto) {
    return this.createAuthor.execute(dto);
  }

  @ApiOperation({ summary: 'Get author by id' })
  @Get(':id')
  get(@Param('id') id: string) {
    return this.getAuthor.execute(id);
  }

  @ApiOperation({ summary: 'Update author by id' })
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateAuthorDto) {
    return this.updateAuthor.execute(id, dto);
  }

  @ApiOperation({ summary: 'Delete author by id' })
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deleteAuthor.execute(id);
  }

  @ApiOperation({ summary: 'List books of an author' })
  @Get(':id/books')
  listBooks(@Param('id') id: string) {
    return this.getAuthorBooks.execute(id);
  }
}