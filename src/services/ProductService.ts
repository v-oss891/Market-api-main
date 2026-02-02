import { ProductRepository } from '../repositories/ProductRepository';
import { MarketRepository } from '../repositories/MarketRepository';
import { AppError } from '../middlewares/error.middleware';
import { Product } from '@prisma/client';

export class ProductService {
  private productRepository: ProductRepository;
  private marketRepository: MarketRepository;

  constructor() {
    this.productRepository = new ProductRepository();
    this.marketRepository = new MarketRepository();
  }

  async createProduct(data: {
    name: string;
    price: number;
    description: string;
    marketId: number;
  }): Promise<Product> {
    const market = await this.marketRepository.findById(data.marketId);

    if (!market) {
      throw new AppError('Market not found', 404);
    }

    return await this.productRepository.create(data);
  }

  async getAllProducts(): Promise<Product[]> {
    return await this.productRepository.findAll();
  }

  async getProductById(id: number): Promise<Product> {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new AppError('Product not found', 404);
    }

    return product;
  }

  async updateProduct(
    id: number,
    data: {
      name?: string;
      price?: number;
      description?: string;
      marketId?: number;
    }
  ): Promise<Product> {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new AppError('Product not found', 404);
    }

    if (data.marketId) {
      const market = await this.marketRepository.findById(data.marketId);

      if (!market) {
        throw new AppError('Market not found', 404);
      }
    }

    return await this.productRepository.update(id, data);
  }

  async deleteProduct(id: number): Promise<void> {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new AppError('Product not found', 404);
    }

    await this.productRepository.delete(id);
  }
}
