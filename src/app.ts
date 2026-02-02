import express, { Application } from 'express';
import cors from 'cors';
import prisma from './prisma/client';
import productRoutes from './routes/product.routes';
import marketRoutes from './routes/market.routes';
import { errorMiddleware } from './middlewares/error.middleware';

interface AppInterface {
  startServer(): void;
  connectDatabase(): Promise<void>;
  initializeRoutes(): void;
}

export default class App implements AppInterface {
  PORT: number;
  app: Application;

  constructor() {
    this.PORT = Number(process.env.PORT) || 3000;
    this.app = express();
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
    this.connectDatabase();
  }

  private initializeMiddlewares(): void {
    this.app.use(cors());
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  initializeRoutes(): void {
    this.app.get('/', (_req, res) => {
      res.status(200).json({
        success: true,
        message: 'Product Market API is running',
      });
    });

    this.app.use('/api/products', productRoutes);
    this.app.use('/api/markets', marketRoutes);
  }

  private initializeErrorHandling(): void {
    this.app.use(errorMiddleware);
  }

  async connectDatabase(): Promise<void> {
    try {
      await prisma.$connect();
      console.log('Database connected successfully');
    } catch (err) {
      console.log('Database connection failed', err);
      process.exit(1);
    }
  }

  startServer(): void {
    this.app.listen(this.PORT, () => {
      console.log(`Server is running on port ${this.PORT}`);
    });
  }
}
