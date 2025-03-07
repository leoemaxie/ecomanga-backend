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
  CreateChallengeDto,
  GetChallengeDto,
  ListChallengeDto,
  ChallengeQueryDto,
  UpdateChallengeDto,
} from './dto';
import { ChallengeService } from './challenge.service';
import { Role } from 'src/common/constants';
import { Challenge, User as UserEntity } from 'src/entities';

@Controller('challenge')
@ApiBearerAuth()
@ApiException()
export class ChallengeController {
  constructor(private readonly challengeService: ChallengeService) {}

  @Post()
  @ApiDataResponse(Challenge)
  @Roles([Role.ADMIN])
  create(
    @User() user: UserEntity,
    @Body() createChallengeDto: CreateChallengeDto,
  ) {
    return this.challengeService.create(createChallengeDto, user);
  }

  @Patch(':id')
  @ApiDataResponse(Challenge)
  @Roles([Role.ADMIN])
  update(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
    @Body() updateChallengeDto: UpdateChallengeDto,
  ) {
    return this.challengeService.update(id, userId, updateChallengeDto);
  }

  @Get(':id')
  @ApiDataResponse(GetChallengeDto)
  findOne(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.challengeService.findOne(id, userId);
  }

  @Get()
  @ApiPaginatedResponse(ListChallengeDto)
  findAll(
    @Req() req: Request,
    @User('id') userId: number,
    @Query() query: ChallengeQueryDto,
  ) {
    return this.challengeService.findAll(req, userId, query);
  }

  @Delete(':id')
  @NoContent()
  @Roles([Role.ADMIN])
  remove(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.challengeService.remove(id, userId);
  }

  @Delete()
  @NoContent()
  @Roles([Role.ADMIN])
  removeAll(@User('id', ParseIntPipe) userId: number) {
    return this.challengeService.removeAll(userId);
  }
}
