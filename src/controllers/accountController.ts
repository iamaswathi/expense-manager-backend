import { Request, Response } from 'express';
import * as accountService from '../services/accountService';

export const createAccount = async (req: Request, res: Response) => {
  try {
    const account = await accountService.createAccount(req.body);
    res.status(201).json(account);
  } catch (error) {
    res.status(400).json({ error: 'Error creating account' });
  }
};

export const getAccounts = async (req: Request, res: Response) => {
  try {
    const accounts = await accountService.getAccounts();
    res.json(accounts);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching accounts' });
  }
};

export const getAccount = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const account = await accountService.getAccountById(id);
    if (account) {
      res.json(account);
    } else {
      res.status(404).json({ error: 'Account not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error fetching account' });
  }
};