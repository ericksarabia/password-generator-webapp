"use server";

import { cryptr } from "@/lib/cripto";
import prisma from "@/lib/prisma";

export const GetPasswordsAction = async () => {
  const passwords = await prisma.password.findMany(); // Placeholder for fetched passwords logic

  return passwords.map((item) => ({
    ...item,
    decryptedPassword: cryptr.decrypt(item.encryptedPassword),
  })); // Masked password
};
