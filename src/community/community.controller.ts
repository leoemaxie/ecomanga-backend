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
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Request } from 'express';
import {
  ApiDataResponse,
  ApiException,
  NoContent,
  User,
} from 'src/common/decorators';
import {
  CreateCommunityDto,
  CommunityQueryDto,
  UpdateCommunityDto,
} from './dto';
import { Community, User as UserEntity } from 'src/entities';
import { CommunityService } from './community.service';

@Controller('community')
@ApiBearerAuth()
@ApiException()
export class CommunityController {
  constructor(private readonly communityService: CommunityService) {}

  @Get()
  @ApiOperation({ summary: 'Get all communities' })
  @ApiDataResponse(Community)
  findAll(@Req() req: Request, @Query() query: CommunityQueryDto) {
    return this.communityService.findAll(req, query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a community' })
  @ApiDataResponse(Community)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.communityService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a community' })
  @ApiDataResponse(Community)
  update(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
    @Body() updateCommunityDto: UpdateCommunityDto,
  ) {
    return this.communityService.update(id, userId, updateCommunityDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a community' })
  @NoContent({
    summary: 'Delete a community',
    description: 'Community deleted successfully',
  })
  remove(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.communityService.remove(id, userId);
  }

  @Delete()
  @ApiOperation({ summary: 'Delete all communities' })
  @NoContent({
    summary: 'Delete all communities',
    description: 'Communities deleted successfully',
  })
  removeAll(@User('id') userId: number) {
    return this.communityService.removeAll(userId);
  }

  @Post()
  @ApiOperation({ summary: 'Create a community' })
  @ApiDataResponse(Community)
  create(
    @User() user: UserEntity,
    @Body() createCommunityDto: CreateCommunityDto,
  ) {
    return this.communityService.create(createCommunityDto, user);
  }

  @Post(':id/join')
  @ApiOperation({ summary: 'Join a community' })
  @ApiDataResponse(Community)
  join(@Param('id', ParseIntPipe) id: number, @User() user: UserEntity) {
    return this.communityService.join(id, user);
  }

  @Post(':id/leave')
  @ApiOperation({ summary: 'Leave a community' })
  @ApiDataResponse(Community)
  leave(@Param('id', ParseIntPipe) id: number, @User() user: UserEntity) {
    return this.communityService.leave(id, user);
  }

  @Get(':id/members')
  @ApiOperation({ summary: 'Get all members of a community' })
  @ApiDataResponse(UserEntity)
  getMembers(@Param('id', ParseIntPipe) id: number) {
    return this.communityService.getMembers(id);
  }

  @Get(':id/members/:userId')
  @ApiOperation({ summary: 'Get a member of a community' })
  @ApiDataResponse(UserEntity)
  getMember(
    @Param('id', ParseIntPipe) id: number,
    @Param('userId', ParseIntPipe) userId: number,
  ) {
    return this.communityService.getMember(id, userId);
  }
}
