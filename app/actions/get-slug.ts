"use server";

import { prisma } from "@/lib/prisma";

export async function getSlug({slug}: {slug: string}) {
    const reparo = await prisma.repair.findUnique({
      where: {
        publicSlug: slug
    
      },
      include: {
        repairUpdate: {
          orderBy: {
            createdAt: 'asc'
          }
        }
      }
    })
    return reparo
}