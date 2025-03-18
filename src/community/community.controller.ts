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
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import {
  ApiDataResponse,
  ApiException,
  ApiPaginatedResponse,
  NoContent,
  User,
} from 'src/common/decorators';
import {
  CreateCommunityDto,
  CommunityQueryDto,
  UpdateCommunityDto,
  GetCommunityDto,
} from './dto';
import { User as UserEntity } from 'src/entities';
import { CommunityService } from './community.service';
import { GetUserDto } from 'src/user/dto';

@Controller('community')
@ApiBearerAuth()
@ApiException()
export class CommunityController {
  constructor(private readonly communityService: CommunityService) {}

  @Get()
  @ApiOperation({ summary: 'Get all communities' })
  @ApiPaginatedResponse(GetCommunityDto)
  findAll(@Query() query: CommunityQueryDto) {
    return this.communityService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a community' })
  @ApiDataResponse(GetCommunityDto)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.communityService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a community' })
  @ApiDataResponse(GetCommunityDto)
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
  @ApiDataResponse(GetCommunityDto)
  create(
    @User() user: UserEntity,
    @Body() createCommunityDto: CreateCommunityDto,
  ) {
    return this.communityService.create(createCommunityDto, user);
  }

  @Post(':id/join')
  @ApiOperation({ summary: 'Join a community' })
  @ApiDataResponse(GetCommunityDto)
  join(@Param('id', ParseIntPipe) id: number, @User() user: UserEntity) {
    return this.communityService.join(id, user);
  }

  @Delete(':id/leave')
  @ApiOperation({ summary: 'Leave a community' })
  @NoContent({
    summary: 'Leave a community',
    description: 'Left community successfully',
  })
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
  @ApiDataResponse(GetUserDto)
  getMember(
    @Param('id', ParseIntPipe) id: number,
    @Param('userId', ParseIntPipe) userId: number,
  ) {
    return this.communityService.getMember(id, userId);
  }
}
