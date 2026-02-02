import { MarketRepository } from '../repositories/MarketRepository';
import { AppError } from '../middlewares/error.middleware';
import { Market } from '@prisma/client';

export class MarketService {
  private marketRepository: MarketRepository;

  constructor() {
    this.marketRepository = new MarketRepository();
  }

  async createMarket(data: {
    name: string;
    location: string;
    ownerName: string;
  }): Promise<Market> {
    return await this.marketRepository.create(data);
  }

  async getAllMarkets(): Promise<Market[]> {
    return await this.marketRepository.findAll();
  }

  async getMarketById(id: number): Promise<Market> {
    const market = await this.marketRepository.findById(id);

    if (!market) {
      throw new AppError('Market not found', 404);
    }

    return market;
  }

  async updateMarket(
    id: number,
    data: {
      name?: string;
      location?: string;
      ownerName?: string;
    }
  ): Promise<Market> {
    const market = await this.marketRepository.findById(id);

    if (!market) {
      throw new AppError('Market not found', 404);
    }

    return await this.marketRepository.update(id, data);
  }

  async deleteMarket(id: number): Promise<void> {
    const market = await this.marketRepository.findById(id);

    if (!market) {
      throw new AppError('Market not found', 404);
    }

    await this.marketRepository.delete(id);
  }
}
