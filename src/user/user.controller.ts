import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Request } from 'express';
import {
  ApiDataResponse,
  ApiException,
  NoContent,
  User,
} from 'src/common/decorators';
import { User as UserEntity } from 'src/entities';
import { UserService } from './user.service';
import { UpdateUserDto, UserQueryDto } from './dto';

@Controller('users')
@ApiBearerAuth()
@ApiException()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Patch()
  @ApiOperation({ summary: 'Update the user profile' })
  @ApiDataResponse(UserEntity)
  updateProfile(
    @User() user: UserEntity,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.userService.update(user, updateUserDto);
  }

  @Delete()
  @NoContent({
    summary: 'Delete the user profile',
    description: 'User deleted successfully',
  })
  remove(@User() user: UserEntity) {
    return this.userService.remove(user);
  }

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  findAll(@Req() req: Request, @Query() query: UserQueryDto) {
    return this.userService.findAll(req, query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user' })
  findOne(@Param('id') id: string) {
    return this.userService.findById(id);
  }
}
