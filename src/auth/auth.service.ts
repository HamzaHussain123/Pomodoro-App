import { Injectable } from '@nestjs/common';
import { CreateUserDTO } from './auth.dto';
import bcrypt from 'bcrypt';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}
  async register(createUserDto: CreateUserDTO): Promise<CreateUserDTO> {
    const plainPassword: string = createUserDto.password;

    const hashedPassword: string = await bcrypt.hash(plainPassword, 10);

    const result: CreateUserDTO = {
      ...createUserDto,
      password: hashedPassword,
    };

    return await this.usersService.createUser(result);
  }
}
