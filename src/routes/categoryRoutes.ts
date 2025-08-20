import { Router } from 'express';
import {
  createCategory,
  getCategories,
  getCategory,
} from '../controllers/categoryController';

const router = Router();

router.post('/', createCategory);
router.get('/', getCategories);
router.get('/:id', getCategory);

export default router;