import { Request, Response } from 'express';
import * as transactionService from '../services/transactionService';

export const createTransaction = async (req: Request, res: Response) => {
  try {
    const transaction = await transactionService.createTransaction(req.body);
    res.status(201).json(transaction);
  } catch (error) {
    res.status(400).json({ error: 'Error creating transaction' });
  }
};

export const getTransactions = async (req: Request, res: Response) => {
  try {
    const { accountId, categoryId, startDate, endDate } = req.query;
    
    const filters = {
      accountId: accountId ? parseInt(accountId as string) : undefined,
      categoryId: categoryId ? parseInt(categoryId as string) : undefined,
      startDate: startDate ? new Date(startDate as string) : undefined,
      endDate: endDate ? new Date(endDate as string) : undefined,
    };

    const transactions = await transactionService.getTransactions(filters);
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching transactions' });
  }
};

export const getTransaction = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const transaction = await transactionService.getTransactionById(id);
    if (transaction) {
      res.json(transaction);
    } else {
      res.status(404).json({ error: 'Transaction not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error fetching transaction' });
  }
};