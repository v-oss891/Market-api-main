import prisma from '../prisma/client';
import { Product } from '@prisma/client';

export class ProductRepository {
  async create(data: {
    name: string;
    price: number;
    description: string;
    marketId: number;
  }): Promise<Product> {
    return await prisma.product.create({
      data,
    });
  }

  async findAll(): Promise<Product[]> {
    return await prisma.product.findMany({
      include: {
        market: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findById(id: number): Promise<Product | null> {
    return await prisma.product.findUnique({
      where: { id },
      include: {
        market: true,
      },
    });
  }

  async update(
    id: number,
    data: {
      name?: string;
      price?: number;
      description?: string;
      marketId?: number;
    }
  ): Promise<Product> {
    return await prisma.product.update({
      where: { id },
      data,
    });
  }

  async delete(id: number): Promise<Product> {
    return await prisma.product.delete({
      where: { id },
    });
  }
}
