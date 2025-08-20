import prisma from '../prisma/client';

export const createAccount = async (data: {
  name: string;
  type: string;
  balance?: number;
  currency?: string;
}) => {
  return await prisma.account.create({
    data: {
      name: data.name,
      type: data.type,
      balance: data.balance || 0,
      currency: data.currency || 'USD',
    },
  });
};

export const getAccounts = async () => {
  return await prisma.account.findMany();
};

export const getAccountById = async (id: number) => {
  return await prisma.account.findUnique({
    where: { id },
    include: { transactions: true },
  });
};

export const updateAccountBalance = async (id: number, amount: number) => {
  return await prisma.account.update({
    where: { id },
    data: { balance: { increment: amount } },
  });
};