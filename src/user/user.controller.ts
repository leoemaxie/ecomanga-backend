import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import {
  ApiDataResponse,
  ApiException,
  ApiPaginatedResponse,
  NoContent,
  User,
} from 'src/common/decorators';
import { User as UserEntity } from 'src/entities';
import { UserService } from './user.service';
import { GetUserDto, ListUserDto, UpdateUserDto, UserQueryDto } from './dto';

@Controller('users')
@ApiBearerAuth()
@ApiException()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Patch(':id')
  @ApiOperation({ summary: 'Update a user' })
  @ApiDataResponse(GetUserDto)
  updateProfile(
    @Param('id') id: string,
    @User() user: UserEntity,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.userService.update(id, user, updateUserDto);
  }

  @Delete(':id')
  @NoContent({
    summary: 'Delete a user',
    description: 'User deleted successfully',
  })
  remove(@Param('id') id: string, @User() user: UserEntity) {
    return this.userService.remove(id, user);
  }

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  @ApiPaginatedResponse(ListUserDto)
  findAll(@Query() query: UserQueryDto) {
    return this.userService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user' })
  @ApiDataResponse(GetUserDto)
  findOne(@Param('id') id: string) {
    return this.userService.findById(id);
  }
}
