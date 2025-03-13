import {
  Controller,
  Get,
  Post,
  Body,
  ParseIntPipe,
  Patch,
  Param,
  Req,
  Query,
  Delete,
  HttpStatus,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Request } from 'express';
import {
  ApiException,
  ApiDataResponse,
  Roles,
  User,
  NoContent,
  ApiPaginatedResponse,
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

@Controller('badge')
@ApiBearerAuth()
@Roles([Role.ADMIN])
@ApiException()
export class BadgeController {
  constructor(private readonly badgeService: BadgeService) {}

  @Post()
  @ApiOperation({ summary: 'Create a badge. Requires Admin Priviledge' })
  @ApiDataResponse(GetBadgeDto, { status: HttpStatus.CREATED })
  create(@User() user: UserEntity, @Body() createBadgeDto: CreateBadgeDto) {
    return this.badgeService.create(createBadgeDto, user);
  }

  @Patch(':id')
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
  @ApiOperation({ summary: 'Get a badge. Requires Admin Priviledge' })
  @ApiDataResponse(GetBadgeDto)
  findOne(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.badgeService.findOne(id, userId);
  }

  @Get()
  @ApiOperation({ summary: 'Get all badges. Requires Admin Priviledge' })
  @ApiPaginatedResponse(ListBadgeDto)
  findAll(@User('id') userId: number, @Query() query: BadgeQueryDto) {
    return this.badgeService.findAll(userId, query);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a badge. Requires Admin Priviledge' })
  @NoContent()
  remove(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.badgeService.remove(id, userId);
  }

  @Delete()
  @ApiOperation({ summary: 'Delete all badges. Requires Admin Priviledge' })
  @NoContent()
  removeAll(@User('id') userId: number) {
    return this.badgeService.removeAll(userId);
  }
}
