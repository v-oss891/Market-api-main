import { Router } from 'express';
import { MarketController } from '../controllers/MarketController';

const router = Router();
const marketController = new MarketController();

router.post('/', marketController.createMarket);
router.get('/', marketController.getAllMarkets);
router.get('/:id', marketController.getMarketById);
router.put('/:id', marketController.updateMarket);
router.delete('/:id', marketController.deleteMarket);

export default router;
