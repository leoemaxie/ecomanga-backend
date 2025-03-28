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
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import {
  ApiException,
  ApiDataResponse,
  Roles,
  User,
  NoContent,
  ApiPaginatedResponse,
} from 'src/common/decorators';
import {
  CreateChallengeDto,
  GetChallengeDto,
  ListChallengeDto,
  ChallengeQueryDto,
  UpdateChallengeDto,
} from './dto';
import { ChallengeService } from './challenge.service';
import { Role } from 'src/common/constants';
import { User as UserEntity } from 'src/entities';

@Controller('challenge')
@ApiBearerAuth()
@ApiException()
export class ChallengeController {
  constructor(private readonly challengeService: ChallengeService) {}

  @Post()
  @ApiOperation({ summary: 'Create Challenge. Requires Admin Priviledge' })
  @ApiDataResponse(GetChallengeDto, { status: HttpStatus.CREATED })
  @Roles([Role.ADMIN])
  create(
    @User() user: UserEntity,
    @Body() createChallengeDto: CreateChallengeDto,
  ) {
    return this.challengeService.create(createChallengeDto, user);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update Challenge. Requires Admin Priviledge' })
  @ApiDataResponse(GetChallengeDto)
  @Roles([Role.ADMIN])
  update(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
    @Body() updateChallengeDto: UpdateChallengeDto,
  ) {
    return this.challengeService.update(id, userId, updateChallengeDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get Challenge' })
  @ApiDataResponse(GetChallengeDto)
  findOne(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.challengeService.findOne(id, userId);
  }

  @Get()
  @ApiOperation({ summary: 'List Challenges' })
  @ApiPaginatedResponse(ListChallengeDto)
  findAll(@User('id') userId: number, @Query() query: ChallengeQueryDto) {
    return this.challengeService.findAll(userId, query);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete Challenge. Requires Admin Priviledge' })
  @NoContent({ summary: 'Challenge Deleted' })
  @Roles([Role.ADMIN])
  remove(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.challengeService.remove(id, userId);
  }

  @Delete()
  @NoContent({ summary: 'Challenges Deleted' })
  @ApiOperation({ summary: 'Delete All Challenges. Requires Admin Priviledge' })
  @Roles([Role.ADMIN])
  removeAll(@User('id', ParseIntPipe) userId: number) {
    return this.challengeService.removeAll(userId);
  }
}
