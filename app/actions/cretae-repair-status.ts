"use server"

import { prisma } from "@/lib/prisma"

import { formStatusSchema, FormStatusSchema } from "../schema/formstatusSchema"

export async function updateRepairStatus(
  repairId: string,
  data: FormStatusSchema
) {
  const parsed = formStatusSchema.safeParse(data)

  if (!parsed.success) {
    return { error: "Dados inválidos" }
  }

  const { status, descriptionsStatus } = parsed.data

  // 1️⃣ Atualiza status atual
  await prisma.repair.update({
    where: { id: repairId },
    data: { status },
  })

  // 2️⃣ Cria registro na timeline
  await prisma.repairUpdate.create({
    data: {
      repairId,
      status,
      description: descriptionsStatus,
    },
  })

  return { success: true }
}
