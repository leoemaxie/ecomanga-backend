import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UploadedFile,
} from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { Multer } from 'multer';
import { User } from 'src/common/decorators';
import { User as UserEntity } from 'src/entities';
import { ProfileService } from './profile.service';
import { UserService } from 'src/user/user.service';
import { FileValidator } from 'src/common/utils';
import { FileUpload, NoContent, ApiDataResponse } from 'src/common/decorators';

@Controller('profile')
export class ProfileController {
  constructor(
    private readonly profileService: ProfileService,
    private readonly userService: UserService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get the user profile' })
  @ApiDataResponse(UserEntity)
  getProfile(@User() user: UserEntity) {
    return { data: user };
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
