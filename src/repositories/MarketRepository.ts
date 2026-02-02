import prisma from '../prisma/client';
import { Market } from '@prisma/client';

export class MarketRepository {
  async create(data: {
    name: string;
    location: string;
    ownerName: string;
  }): Promise<Market> {
    return await prisma.market.create({
      data,
    });
  }

  async findAll(): Promise<Market[]> {
    return await prisma.market.findMany({
      include: {
        products: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findById(id: number): Promise<Market | null> {
    return await prisma.market.findUnique({
      where: { id },
      include: {
        products: true,
      },
    });
  }

  async update(
    id: number,
    data: {
      name?: string;
      location?: string;
      ownerName?: string;
    }
  ): Promise<Market> {
    return await prisma.market.update({
      where: { id },
      data,
    });
  }

  async delete(id: number): Promise<Market> {
    return await prisma.market.delete({
      where: { id },
    });
  }
}
