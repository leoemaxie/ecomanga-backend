import {
  Controller,
  Get,
  Post,
  Body,
  ParseIntPipe,
  Patch,
  Param,
  Query,
  Delete,
  HttpStatus,
  Put,
  UploadedFile,
  HttpCode,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import {
  ApiException,
  ApiDataResponse,
  Roles,
  User,
  NoContent,
  ApiPaginatedResponse,
  FileUpload,
} from 'src/common/decorators';
import {
  BadgeQueryDto,
  CreateBadgeDto,
  GetBadgeDto,
  ListBadgeDto,
  UpdateBadgeDto,
} from './dto';
import { BadgeService } from './badge.service';
import { Role } from 'src/common/constants';
import { User as UserEntity } from 'src/entities';
import { FileUploadResponseDto } from 'src/common/dto';
import { FileValidator } from 'src/common/utils';

@Controller('badge')
@ApiBearerAuth()
@ApiException()
export class BadgeController {
  constructor(private readonly badgeService: BadgeService) {}
  @Get('assignable')
  @Roles([Role.USER, Role.ADMIN])
  @ApiOperation({ summary: 'Get all assignable badges' })
  @ApiPaginatedResponse(ListBadgeDto)
  findAssignable(@Query() query: BadgeQueryDto) {
    return this.badgeService.findAssignable(query);
  }

  @Post()
  @Roles([Role.ADMIN])
  @ApiOperation({ summary: 'Create a badge. Requires Admin Priviledge' })
  @ApiDataResponse(GetBadgeDto, { status: HttpStatus.CREATED })
  create(@User() user: UserEntity, @Body() createBadgeDto: CreateBadgeDto) {
    return this.badgeService.create(createBadgeDto, user);
  }

  @Patch(':id')
  @Roles([Role.ADMIN])
  @ApiOperation({ summary: 'Update a badge. Requires Admin Priviledge' })
  @ApiDataResponse(GetBadgeDto)
  update(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
    @Body() updateBadgeDto: UpdateBadgeDto,
  ) {
    return this.badgeService.update(id, userId, updateBadgeDto);
  }

  @Get(':id')
  @Roles([Role.ADMIN])
  @ApiOperation({ summary: 'Get a badge. Requires Admin Priviledge' })
  @ApiDataResponse(GetBadgeDto)
  findOne(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.badgeService.findOne(id, userId);
  }

  @Get()
  @Roles([Role.ADMIN])
  @ApiOperation({ summary: 'Get all badges. Requires Admin Priviledge' })
  @ApiPaginatedResponse(ListBadgeDto)
  findAll(@User('id') userId: number, @Query() query: BadgeQueryDto) {
    return this.badgeService.findAll(userId, query);
  }

  @Put(':id/icon')
  @Roles([Role.ADMIN])
  @FileUpload({
    summary: 'Update badge icon. Requires Admin Priviledge',
    description: 'Image (JPEG or PNG, max size: 2MB)',
  })
  @ApiDataResponse(FileUploadResponseDto)
  updatePicture(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
    @UploadedFile(FileValidator(/jpe?g|png/)) file: Express.Multer.File,
  ) {
    return this.badgeService.updateIcon(id, userId, file);
  }

  @Delete(':id/icon')
  @Roles([Role.ADMIN])
  @NoContent({
    summary: 'Delete badge icon. Requires Admin Priviledge',
    description: 'Image deleted successfully',
  })
  removePostImage(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
  ) {
    return this.badgeService.removeIcon(id, userId);
  }

  @Delete(':id')
  @Roles([Role.ADMIN])
  @ApiOperation({ summary: 'Delete a badge. Requires Admin Priviledge' })
  @NoContent()
  remove(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.badgeService.remove(id, userId);
  }

  @Post(':id/assign/:assigneeId')
  @HttpCode(HttpStatus.OK)
  @Roles([Role.ADMIN])
  @ApiOperation({
    summary: 'Assign a badge to a user. Requires Admin Priviledge',
  })
  assign(
    @Param('id', ParseIntPipe) id: number,
    @Param('assigneeId', ParseIntPipe) assigneeId: number,
    @User('id') userId: number,
  ) {
    return this.badgeService.assign(id, userId, assigneeId);
  }

  @Delete(':id/unassign/:assigneeId')
  @Roles([Role.ADMIN])
  @ApiOperation({
    summary: 'Unassign a badge from a user. Requires Admin Priviledge',
  })
  @NoContent()
  unassign(
    @Param('id', ParseIntPipe) id: number,
    @Param('assigneeId', ParseIntPipe) assigneeId: number,
    @User('id') userId: number,
  ) {
    return this.badgeService.unassign(id, userId, assigneeId);
  }

  @Delete()
  @Roles([Role.ADMIN])
  @ApiOperation({ summary: 'Delete all badges. Requires Admin Priviledge' })
  @NoContent()
  removeAll(@User('id') userId: number) {
    return this.badgeService.removeAll(userId);
  }
}
