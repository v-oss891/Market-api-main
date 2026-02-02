import { Request, Response, NextFunction } from 'express';
import { ProductService } from '../services/ProductService';

export class ProductController {
  private productService: ProductService;

  constructor() {
    this.productService = new ProductService();
  }

  createProduct = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { name, price, description, marketId } = req.body;
      if (!name || name.trim().length < 2 || name.trim().length > 100) {
        res.status(400).json({
          success: false,
          message: 'Name must be between 2 and 100 characters',
        });
        return;
      }

      if (price === undefined || price < 0) {
        res.status(400).json({
          success: false,
          message: 'Price must be a positive number',
        });
        return;
      }

      if (!description || description.trim().length < 5 || description.trim().length > 500) {
        res.status(400).json({
          success: false,
          message: 'Description must be between 5 and 500 characters',
        });
        return;
      }

      if (!marketId || marketId < 1) {
        res.status(400).json({
          success: false,
          message: 'Valid market ID is required',
        });
        return;
      }

      const product = await this.productService.createProduct({
        name: name.trim(),
        price: Number(price),
        description: description.trim(),
        marketId: Number(marketId),
      });

      res.status(201).json({
        success: true,
        message: 'Product created successfully',
        data: product,
      });
    } catch (error) {
      next(error);
    }
  };

  getAllProducts = async (
    _req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const products = await this.productService.getAllProducts();

      res.status(200).json({
        success: true,
        message: 'Products retrieved successfully',
        data: products,
      });
    } catch (error) {
      next(error);
    }
  };

  getProductById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = parseInt(req.params.id);

      const product = await this.productService.getProductById(id);

      res.status(200).json({
        success: true,
        message: 'Product retrieved successfully',
        data: product,
      });
    } catch (error) {
      next(error);
    }
  };

  updateProduct = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const { name, price, description, marketId } = req.body;
      if (name !== undefined && (name.trim().length < 2 || name.trim().length > 100)) {
        res.status(400).json({
          success: false,
          message: 'Name must be between 2 and 100 characters',
        });
        return;
      }

      if (price !== undefined && price < 0) {
        res.status(400).json({
          success: false,
          message: 'Price must be a positive number',
        });
        return;
      }

      if (description !== undefined && (description.trim().length < 5 || description.trim().length > 500)) {
        res.status(400).json({
          success: false,
          message: 'Description must be between 5 and 500 characters',
        });
        return;
      }

      if (marketId !== undefined && marketId < 1) {
        res.status(400).json({
          success: false,
          message: 'Valid market ID is required',
        });
        return;
      }

      const product = await this.productService.updateProduct(id, {
        name: name?.trim(),
        price: price !== undefined ? Number(price) : undefined,
        description: description?.trim(),
        marketId: marketId !== undefined ? Number(marketId) : undefined,
      });

      res.status(200).json({
        success: true,
        message: 'Product updated successfully',
        data: product,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteProduct = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = parseInt(req.params.id);

      await this.productService.deleteProduct(id);

      res.status(200).json({
        success: true,
        message: 'Product deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  };
}
