import { Router } from 'express';
import {
  createTransaction,
  getTransactions,
  getTransaction,
} from '../controllers/transactionController';

const router = Router();

router.post('/', createTransaction);
router.get('/', getTransactions);
router.get('/:id', getTransaction);

export default router;