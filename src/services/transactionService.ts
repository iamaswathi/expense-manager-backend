import prisma from '../prisma/client';
import { updateAccountBalance } from './accountService';

export const createTransaction = async (data: {
  amount: number;
  description?: string;
  type: string;
  accountId: number;
  categoryId?: number;
}) => {
  // Start a transaction
  const result = await prisma.$transaction(async (prisma: any) => {
    // Create the transaction
    const transaction = await prisma.transaction.create({
      data: {
        amount: data.amount,
        description: data.description,
        type: data.type,
        accountId: data.accountId,
        categoryId: data.categoryId,
      },
    });

    // Update account balance
    const amountToUpdate = data.type === 'income' ? data.amount : -data.amount;
    await prisma.account.update({
      where: { id: data.accountId },
      data: { balance: { increment: amountToUpdate } },
    });

    return transaction;
  });

  return result;
};

export const getTransactions = async (filters?: {
  accountId?: number;
  categoryId?: number;
  startDate?: Date;
  endDate?: Date;
}) => {
  return await prisma.transaction.findMany({
    where: {
      accountId: filters?.accountId,
      categoryId: filters?.categoryId,
      date: {
        gte: filters?.startDate,
        lte: filters?.endDate,
      },
    },
    include: {
      account: true,
      category: true,
    },
    orderBy: {
      date: 'desc',
    },
  });
};

export const getTransactionById = async (id: number) => {
  return await prisma.transaction.findUnique({
    where: { id },
    include: {
      account: true,
      category: true,
    },
  });
};