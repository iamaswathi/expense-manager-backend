import prisma from '../prisma/client';

export const createCategory = async (data: { name: string; type: string }) => {
  return await prisma.category.create({ data });
};

export const getCategories = async () => {
  return await prisma.category.findMany();
};

export const getCategoryById = async (id: number) => {
  return await prisma.category.findUnique({
    where: { id },
    include: { transactions: true },
  });
};