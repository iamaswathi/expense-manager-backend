import { Router } from 'express';
import {
  createAccount,
  getAccounts,
  getAccount,
} from '../controllers/accountController';

const router = Router();

router.post('/', createAccount);
router.get('/', getAccounts);
router.get('/:id', getAccount);

export default router;