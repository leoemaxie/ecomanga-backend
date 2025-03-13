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
  CreateProductDto,
  GetProductDto,
  ProductQueryDto,
  ListProductDto,
  UpdateProductDto,
} from './dto';
import { ProductService } from './product.service';
import { User as UserEntity } from 'src/entities';

@Controller('product')
@ApiBearerAuth()
@ApiException()
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  @ApiOperation({ summary: 'Create a product' })
  @ApiDataResponse(GetProductDto, { status: HttpStatus.CREATED })
  create(@User() user: UserEntity, @Body() createProductDto: CreateProductDto) {
    return this.productService.create(createProductDto, user);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a product' })
  @ApiDataResponse(GetProductDto)
  update(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return this.productService.update(id, userId, updateProductDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all products' })
  @ApiPaginatedResponse(ListProductDto)
  findAll(
    @Req() req: Request,
    @User('id') userId: number,
    @Query() query: ProductQueryDto,
  ) {
    return this.productService.findAll(req, query, userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a product' })
  @ApiDataResponse(GetProductDto)
  findOne(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.productService.findOne(id, userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a product' })
  @NoContent()
  remove(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.productService.delete(id, userId);
  }

  @Delete()
  @ApiOperation({ summary: 'Delete all products' })
  @NoContent()
  removeAll(@User('id') userId: number) {
    return this.productService.deleteAll(userId);
  }
}
