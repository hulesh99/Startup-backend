import { Injectable ,NotFoundException,ConflictException,BadRequestException} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { User, Prisma } from "../../generated/prisma/client.js";
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) {}

    create(data: Prisma.UserCreateInput) {

      return  this.prisma.user.create({
            data: data,
        });
  }

    findOne(userWhereUniqueInput: Prisma.UserWhereUniqueInput):Promise<User | null> {
        return this.prisma.user.findUnique({
            where: userWhereUniqueInput,
        });
    }

   async findAll(params: {
      skip?: number;
      take?: number;
      cursor?: Prisma.UserWhereUniqueInput;
      where?: Prisma.UserWhereInput;
      orderBy?: Prisma.UserOrderByWithRelationInput;
    }): Promise<User[]> {
      const { skip, take, cursor, where, orderBy } = params;
      return this.prisma.user.findMany({
        skip,
        take,
        cursor,
        where,
        orderBy,
      });
    }
}
