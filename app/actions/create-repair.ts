"use server";

import { auth } from "@/lib/auth";
import { FormReparoSchema } from "../schema/formreparoschema";
import { prisma } from "@/lib/prisma";
import { da } from "zod/v4/locales";
import { uuid } from "zod";
import { randomBytes } from "crypto";

export async function createRepair(data: FormReparoSchema) {
   const session =await auth()
   if(!session){
    return{
        data:null,
        error:"Usuário não autenticado"
    }
   }
   const userId = session?.user?.id
    const slug = randomBytes(4).toString("hex")
   try{
  const reparo = await prisma.repair.create({
      data: {
        userId,
        user: undefined as any,
        nome: data.nome,
        telefone: data.telefone,
        marca: data.marca,
        modelo: data.modelo,
        descricao: data.descricao,
        publicSlug: slug,
        status: "recebido",
      },
    })
    console.log("criado sucesso",reparo)
    return({
        data:reparo,
        error:null
    })

   }catch(error){
    return{
        data:null,
        error:"Erro ao criar reparo"
    }
   }
}