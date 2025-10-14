import { UserRepositoryPort } from '../../../core/domain/users/user.repository.port';
import { User } from '../../../core/domain/users/user.entity';

export class InMemoryUserRepository implements UserRepositoryPort {
  private store = new Map<string, User>();

  async save(user: User): Promise<User> {
    this.store.set(user.id, user);
    return user;
  }
  async findById(id: string): Promise<User | null> {
    return this.store.get(id) ?? null;
  }
  async findAll(): Promise<User[]> {
    return Array.from(this.store.values());
  }
  async existsByEmail(email: string): Promise<boolean> {
    return Array.from(this.store.values()).some(u => u.email === email);
  }
}
