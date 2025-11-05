"use server";

import prisma from "@/lib/prisma";

export const DeletePasswordAction = async (id: string) => {
  // Placeholder for delete password logic
  return await prisma.password.delete({
    where: { id },
  });
};
