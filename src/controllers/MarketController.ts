import { Request, Response, NextFunction } from 'express';
import { MarketService } from '../services/MarketService';

export class MarketController {
  private marketService: MarketService;

  constructor() {
    this.marketService = new MarketService();
  }

  createMarket = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { name, location, ownerName } = req.body;
      if (!name || name.trim().length < 2 || name.trim().length > 100) {
        res.status(400).json({
          success: false,
          message: 'Name must be between 2 and 100 characters',
        });
        return;
      }

      if (!location || location.trim().length < 2 || location.trim().length > 200) {
        res.status(400).json({
          success: false,
          message: 'Location must be between 2 and 200 characters',
        });
        return;
      }

      if (!ownerName || ownerName.trim().length < 2 || ownerName.trim().length > 100) {
        res.status(400).json({
          success: false,
          message: 'Owner name must be between 2 and 100 characters',
        });
        return;
      }

      const market = await this.marketService.createMarket({
        name: name.trim(),
        location: location.trim(),
        ownerName: ownerName.trim(),
      });

      res.status(201).json({
        success: true,
        message: 'Market created successfully',
        data: market,
      });
    } catch (error) {
      next(error);
    }
  };

  getAllMarkets = async (
    _req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const markets = await this.marketService.getAllMarkets();

      res.status(200).json({
        success: true,
        message: 'Markets retrieved successfully',
        data: markets,
      });
    } catch (error) {
      next(error);
    }
  };

  getMarketById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = parseInt(req.params.id);

      const market = await this.marketService.getMarketById(id);

      res.status(200).json({
        success: true,
        message: 'Market retrieved successfully',
        data: market,
      });
    } catch (error) {
      next(error);
    }
  };

  updateMarket = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const { name, location, ownerName } = req.body;
      if (name !== undefined && (name.trim().length < 2 || name.trim().length > 100)) {
        res.status(400).json({
          success: false,
          message: 'Name must be between 2 and 100 characters',
        });
        return;
      }

      if (location !== undefined && (location.trim().length < 2 || location.trim().length > 200)) {
        res.status(400).json({
          success: false,
          message: 'Location must be between 2 and 200 characters',
        });
        return;
      }

      if (ownerName !== undefined && (ownerName.trim().length < 2 || ownerName.trim().length > 100)) {
        res.status(400).json({
          success: false,
          message: 'Owner name must be between 2 and 100 characters',
        });
        return;
      }

      const market = await this.marketService.updateMarket(id, {
        name: name?.trim(),
        location: location?.trim(),
        ownerName: ownerName?.trim(),
      });

      res.status(200).json({
        success: true,
        message: 'Market updated successfully',
        data: market,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteMarket = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = parseInt(req.params.id);

      await this.marketService.deleteMarket(id);

      res.status(200).json({
        success: true,
        message: 'Market deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  };
}
