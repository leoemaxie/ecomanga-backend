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
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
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
import { Badge, User as UserEntity } from 'src/entities';

@Controller('badge')
@ApiBearerAuth()
@Roles([Role.ADMIN])
@ApiException()
export class BadgeController {
  constructor(private readonly badgeService: BadgeService) {}

  @Post()
  @ApiDataResponse(Badge)
  create(@User() user: UserEntity, @Body() createBadgeDto: CreateBadgeDto) {
    return this.badgeService.create(createBadgeDto, user);
  }

  @Patch(':id')
  @ApiDataResponse(Badge)
  update(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
    @Body() updateBadgeDto: UpdateBadgeDto,
  ) {
    return this.badgeService.update(id, userId, updateBadgeDto);
  }

  @Get(':id')
  @ApiDataResponse(GetBadgeDto)
  findOne(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.badgeService.findOne(id, userId);
  }

  @Get()
  @ApiPaginatedResponse(ListBadgeDto)
  findAll(
    @Req() req: Request,
    @User('id') userId: number,
    @Query() query: BadgeQueryDto,
  ) {
    return this.badgeService.findAll(req, userId, query);
  }

  @Delete(':id')
  @NoContent()
  remove(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.badgeService.remove(id, userId);
  }

  @Delete()
  @NoContent()
  removeAll(@User('id') userId: number) {
    return this.badgeService.removeAll(userId);
  }
}
