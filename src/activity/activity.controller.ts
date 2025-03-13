import {
  Controller,
  Get,
  Param,
  Delete,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ActivityService } from './activity.service';
import {
  ApiDataResponse,
  ApiException,
  ApiPaginatedResponse,
  NoContent,
  User,
} from 'src/common/decorators';
import {
  DeleteActivityQueryDto,
  GetActivityDto,
  GetActivityQueryDto,
  ListActivityDto,
} from './dto';

@Controller('activity')
@ApiBearerAuth()
@ApiException()
export class ActivityController {
  constructor(private readonly activityService: ActivityService) {}

  @Get()
  @ApiOperation({ summary: 'Get all activities' })
  @ApiPaginatedResponse(ListActivityDto)
  findAll(@User('id') userId: number, @Query() query: GetActivityQueryDto) {
    return this.activityService.getActivities(userId, query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an activity' })
  @ApiDataResponse(GetActivityDto)
  findOne(@User('id') userId: number, @Param('id', ParseIntPipe) id: number) {
    return this.activityService.getActivity(id, userId);
  }

  @Delete(':id')
  @NoContent({
    summary: 'Delete an activity',
    description: 'Activity deleted successfully',
  })
  remove(@User('id') userId: number, @Param('id', ParseIntPipe) id: number) {
    return this.activityService.deleteActivity(id, userId);
  }

  @Delete()
  @NoContent({
    summary: 'Delete all activities',
    description: 'Activities deleted successfully',
  })
  removeAll(
    @User('id') userId: number,
    @Query() query: DeleteActivityQueryDto,
  ) {
    return this.activityService.deleteActivities(userId, query);
  }
}
