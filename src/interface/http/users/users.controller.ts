import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { ApiProperty, ApiTags } from '@nestjs/swagger';
import { CreateUserUseCase } from '../../../core/application/users/usecases/create-user.usecase';
import { GetUserUseCase } from '../../../core/application/users/usecases/get-user.usecase';
import { ListUsersUseCase } from '../../../core/application/users/usecases/list-users.usecase';
import { toUserDto } from '../../../core/application/users/mappers/user.mapper';

class CreateUserRequest {
  @ApiProperty() name!: string;
  @ApiProperty() email!: string;
}

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(
    private readonly createUser: CreateUserUseCase,
    private readonly getUser: GetUserUseCase,
    private readonly listUsers: ListUsersUseCase,
  ) {}

  @Post()
  async create(@Body() body: CreateUserRequest) {
    if (!body?.name || !body?.email) {
      throw new Error('name and email are required');
    }
    const user = await this.createUser.execute({ name: body.name, email: body.email });
    return toUserDto(user);
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    const user = await this.getUser.execute(id);
    if (!user) return { message: 'Not found' };
    return toUserDto(user);
  }

  @Get()
  async list() {
    const users = await this.listUsers.execute();
    return users.map(toUserDto);
  }
}
