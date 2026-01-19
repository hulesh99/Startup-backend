import { Injectable ,NotFoundException,ConflictException,BadRequestException} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  create(dto: CreateUserDto) {
    if (dto.email === 'test@example.com') {
        throw new ConflictException('Email already exists');
      }
    return {
      message: 'User created',
      user: dto,
    };
  }
  findOne(id: number) {
      if (id < 1) {
          throw new BadRequestException('Not a valid id');
      } else if (id > 10) {
          throw new NotFoundException('User not found');
      }

      return {
          id,
          email: 'test@example.com',
      };
  }

  findAll(page: number, limit: number, email?: string) {
    return {
      page,
      limit,
      filter: {
        email,
      },
      data: [],
    };
  }
}
