import { randomUUID } from 'crypto';
import { User } from '../../../domain/users/user.entity';
import { UserRepositoryPort } from '../../../domain/users/user.repository.port';
import { CreateUserDto } from '../dto/create-user.dto';

export class CreateUserUseCase {
  constructor(private readonly userRepo: UserRepositoryPort) {}

  async execute(input: CreateUserDto): Promise<User> {
    const emailTaken = await this.userRepo.existsByEmail(input.email);
    if (emailTaken) {
      throw new Error('Email already in use');
    }
    const user = new User(randomUUID(), input.name, input.email);
    return this.userRepo.save(user);
  }
}
