import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { USER_REPOSITORY } from '../../../core/application/users/tokens';
import { InMemoryUserRepository } from '../../../infrastructure/users/in-memory/in-memory-user.repository';
import { CreateUserUseCase } from '../../../core/application/users/usecases/create-user.usecase';
import { GetUserUseCase } from '../../../core/application/users/usecases/get-user.usecase';
import { ListUsersUseCase } from '../../../core/application/users/usecases/list-users.usecase';
import { PrismaService } from '../../../infrastructure/users/prisma/prisma.service';
import { PrismaUserRepository } from '../../../infrastructure/users/prisma/prisma-user.repository';

const usePrisma = !!process.env.DATABASE_URL;

@Module({
  controllers: [UsersController],
  providers: [
    ...(usePrisma ? [PrismaService] : []),
    {
      provide: USER_REPOSITORY,
      useFactory: (prisma?: PrismaService) => {
        return usePrisma ? new PrismaUserRepository(prisma!) : new InMemoryUserRepository();
      },
      inject: usePrisma ? [PrismaService] : [],
    },
    {
      provide: CreateUserUseCase,
      useFactory: (repo: any) => new CreateUserUseCase(repo),
      inject: [USER_REPOSITORY],
    },
    {
      provide: GetUserUseCase,
      useFactory: (repo: any) => new GetUserUseCase(repo),
      inject: [USER_REPOSITORY],
    },
    {
      provide: ListUsersUseCase,
      useFactory: (repo: any) => new ListUsersUseCase(repo),
      inject: [USER_REPOSITORY],
    },
  ],
})
export class UsersHttpModule {}
