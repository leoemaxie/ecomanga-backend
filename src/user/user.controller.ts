import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UploadedFile,
  UseInterceptors,
  Req,
  HttpCode,
  HttpStatus,
  Query,
  ParseFilePipeBuilder,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiExtraModels,
  ApiOperation,
} from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { Request } from 'express';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { FileUploadDto, MappedData, Pagination } from 'src/common/dto';
import { Multer } from 'multer';

@Controller('user')
@ApiBearerAuth()
@ApiExtraModels(MappedData)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get the user profile' })
  getProfile(@Req() req: Request) {
    return req.user;
  }

  @Patch()
  @ApiOperation({ summary: 'Update the user profile' })
  updateProfile(@Req() req, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(req.user, updateUserDto);
  }

  @Delete()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a user' })
  remove(@Req() req) {
    return this.userService.remove(req.user);
  }

  @Get('all')
  @ApiOperation({ summary: 'Get all users' })
  findAll(@Req() req: Request, @Query() pagination: Pagination) {
    return this.userService.findAll(req, pagination);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user' })
  findOne(@Param('id') id: string) {
    return this.userService.findById(id);
  }

  @Patch('picture')
  @UseInterceptors(FileInterceptor('file'))
  @ApiOperation({ summary: 'Update a user profile picture' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Image (JPEG or PNG, max size: 2MB)',
    type: FileUploadDto,
  })
  updatePicture(
    @Req() req: Request,
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addFileTypeValidator({
          fileType: /jpe?g|png/,
        })
        .addMaxSizeValidator({
          maxSize: 2 * 1024 * 1024,
        })
        .build({
          errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
        }),
    )
    file: Express.Multer.File,
  ) {
    return this.userService.uploadPicture(req.user, file);
  }

  @Delete('picture')
  @ApiOperation({ summary: 'Delete a user profile picture' })
  removePicture(@Req() req: Request) {
    return this.userService.removePicture(req.user);
  }
}
