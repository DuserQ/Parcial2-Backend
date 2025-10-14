import { UserRepositoryPort } from '../../../domain/users/user.repository.port';
import { User } from '../../../domain/users/user.entity';

export class ListUsersUseCase {
  constructor(private readonly userRepo: UserRepositoryPort) {}

  async execute(): Promise<User[]> {
    return this.userRepo.findAll();
  }
}
