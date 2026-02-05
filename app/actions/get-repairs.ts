"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { da } from "zod/v4/locales";

export async function getReparos() {
  const session = await auth()
  if (!session?.user?.id) return []

  return prisma.repair.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    
  })
}
