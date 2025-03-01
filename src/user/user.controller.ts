import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  Delete,
  UploadedFile,
  Req,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import {
  ApiDataResponse,
  ApiException,
  ApiPaginatedResponse,
  FileUpload,
  NoContent,
  User,
} from 'src/common/decorators';
import { FileValidator } from 'src/common/utils';
import { User as UserEntity } from 'src/entities';
import { UserService } from './user.service';
import { Multer } from 'multer';
import { UpdateUserDto, UserQuery, UserQueryResponseDto } from './dto';

@Controller('users')
@ApiBearerAuth()
@ApiException()
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get('me')
  @ApiOperation({ summary: 'Get the user profile' })
  @ApiDataResponse(UserEntity)
  getProfile(@User() user: UserEntity) {
    return { data: user };
  }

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
  @ApiPaginatedResponse(UserQueryResponseDto)
  findAll(@Req() req, @Query() query: UserQuery) {
    return this.userService.findAll(req, query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user' })
  findOne(@Param('id') id: string) {
    return this.userService.findById(id);
  }

  @Patch('picture')
  @FileUpload({
    summary: 'Update a user profile picture',
    description: 'Image (JPEG or PNG, max size: 2MB)',
  })
  updatePicture(
    @User() user: UserEntity,
    @UploadedFile(FileValidator(/jpe?g|png/))
    file: Express.Multer.File,
  ) {
    return this.userService.uploadPicture(user, file);
  }

  @Delete('picture')
  @NoContent({
    summary: 'Delete a user profile picture',
    description: 'Picture deleted successfully',
  })
  removePicture(@User() user: UserEntity) {
    return this.userService.removePicture(user);
  }
}
