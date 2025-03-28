import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Req,
  Query,
  HttpStatus,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Request } from 'express';
import {
  ApiException,
  ApiDataResponse,
  User,
  NoContent,
  ApiPaginatedResponse,
} from 'src/common/decorators';
import {
  CreateCartDto,
  UpdateCartDto,
  CartQueryDto,
  ListCartDto,
  GetCartDto,
} from './dto';
import { CartService } from './cart.service';
import { User as UserEntity } from 'src/entities';

@Controller('cart')
@ApiBearerAuth()
@ApiException()
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post()
  @ApiOperation({ summary: 'Create a cart' })
  @ApiDataResponse(GetCartDto, { status: HttpStatus.CREATED })
  create(@User() user: UserEntity, @Body() createCartDto: CreateCartDto) {
    return this.cartService.create(createCartDto, user);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a cart' })
  @ApiDataResponse(GetCartDto)
  update(
    @Param('id', ParseIntPipe) id: number,
    @User() user: UserEntity,
    @Body() updateCartDto: UpdateCartDto,
  ) {
    return this.cartService.update(id, user.id, updateCartDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all carts' })
  @ApiPaginatedResponse(ListCartDto)
  findAll(
    @Req() req: Request,
    @User('id') userId: number,
    @Query() query: CartQueryDto,
  ) {
    return this.cartService.findAll(req, query, userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a cart' })
  @ApiDataResponse(GetCartDto)
  findOne(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.cartService.getOne(id, userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a cart' })
  @NoContent({
    summary: 'Delete a cart',
    description: 'Cart deleted successfully',
  })
  remove(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.cartService.delete(id, userId);
  }

  @Delete()
  @ApiOperation({ summary: 'Delete all carts' })
  @NoContent({
    summary: 'Delete all carts',
    description: 'Carts deleted successfully',
  })
  removeAll(@User('id') userId: number) {
    return this.cartService.deleteAll(userId);
  }
}
