import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ProductsService, type Product } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) { }

  @Get('category/:category')
  findByCategory(@Param('category') category: string): Product[] {
    return this.productsService.findByCategory(category);
  }

  @Get('available')
  findAvailable(): Product[] {
    return this.productsService.findAvailable();
  }

  @Get()
  findAll(): Product[] {
    return this.productsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Product | { message: string } {
    const product = this.productsService.findOne(parseInt(id));
    if (!product) {
      return { message: `Product with ID ${id} not found` };
    }
    return product;
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: Omit<Product, 'id' | 'createdAt'>): Product {
    return this.productsService.create(dto);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: Partial<Omit<Product, 'id' | 'createdAt'>>,
  ): Product | { message: string } {
    const updated = this.productsService.update(parseInt(id), dto);
    if (!updated) {
      return { message: `Product with ID ${id} not found` };
    }
    return updated;
  }

  @Delete(':id')
  delete(@Param('id') id: string): { message: string } {
    const deleted = this.productsService.delete(parseInt(id));
    if (!deleted) {
      return { message: `Product with ID ${id} not found` };
    }
    return { message: `Product with ID ${id} successfully deleted` };
  }
}