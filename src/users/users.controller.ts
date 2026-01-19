import { Controller, Get, Param, ParseIntPipe,Post,Body,Query } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';
import { PaginationDto } from './dto/pagination.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
      return this.usersService.findOne(id);
    }

    @Get()
    findAll(@Query() pagination: PaginationDto) {
      return this.usersService.findAll(
        pagination.page,
        pagination.limit,
          pagination.email,
      );
    }
}
