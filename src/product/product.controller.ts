import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Query,
  HttpStatus,
  Put,
  UploadedFile,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import {
  ApiException,
  ApiDataResponse,
  User,
  NoContent,
  ApiPaginatedResponse,
  FileUpload,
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
import { FileUploadResponseDto } from 'src/common/dto';
import { FileValidator } from 'src/common/utils';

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

  @Put(':id/image')
  @FileUpload({
    summary: 'Update a product image',
    description: 'Image (JPEG or PNG, max size: 2MB)',
  })
  @ApiDataResponse(FileUploadResponseDto)
  updatePicture(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
    @UploadedFile(FileValidator(/jpe?g|png/)) file: Express.Multer.File,
  ) {
    return this.productService.updateProductImage(id, userId, file);
  }

  @Delete(':id/image')
  @NoContent({
    summary: 'Delete a product image',
    description: 'Image deleted successfully',
  })
  removePostImage(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
  ) {
    return this.productService.removeProductImage(id, userId);
  }

  @Get()
  @ApiOperation({ summary: 'Get all products' })
  @ApiPaginatedResponse(ListProductDto)
  findAll(@User('id') userId: number, @Query() query: ProductQueryDto) {
    return this.productService.findAll(query, userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a product' })
  @ApiDataResponse(GetProductDto)
  findOne(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.productService.findOne(id, userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a product' })
  @NoContent({
    summary: 'Delete a product',
    description: 'Product deleted successfully',
  })
  remove(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.productService.delete(id, userId);
  }

  @Delete()
  @ApiOperation({ summary: 'Delete all products' })
  @NoContent({
    summary: 'Delete all products',
    description: 'Products deleted successfully',
  })
  removeAll(@User('id') userId: number) {
    return this.productService.deleteAll(userId);
  }
}
