import { User } from '../../../domain/users/user.entity';
import { UserDto } from '../dto/user.dto';

export const toUserDto = (u: User): UserDto => ({
  id: u.id,
  name: u.name,
  email: u.email,
});
