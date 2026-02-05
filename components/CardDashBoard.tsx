"use client"
import { LucideTimerReset, ServerCogIcon, Smartphone, Timer } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Repair } from "@/lib/generated/prisma";

type CardDashBoardProps = {
    repairs: Repair[]
}

export   function CardDashBoard({repairs}:CardDashBoardProps){
    function formatedstatus(status: string) {
  switch (status) {
    case "agurdando_Peças":
      return "🔧 Em andamento"
    case "aguardando":
      return "⏳ Aguardando"
    case "em_Reparo":
      return "🔧 Em Reparo"
    case "diagnóstico":
      return "🔧 Diagnóstico"
    case "finalizados":
      return "✅ Finalizados"
    default:
      return "🔧 Em andamento"
  }
}

function countaguardando(reparos: Repair[]) {
  return reparos.filter((reparo) => reparo.status === "aguardando").length
}

function countfinalizados(reparos: Repair[]) {
  return reparos.filter((reparo) => reparo.status === "finalizado").length
}

function countemandamento(reparos: Repair[]) {
  return reparos.filter((reparo) => reparo.status === "em_reparo").length
}

   
    return(
        <div className="grid md:grid-cols-4 gap-5 mx-auto w-full">
            <Card>
                <CardHeader>
                    <CardDescription> Reparos</CardDescription>
                </CardHeader>
                <CardContent>
                    
                    <CardTitle className="text-7xl flex  items-center justify-between   font-extrabold">{repairs.length}<ServerCogIcon /></CardTitle>
                </CardContent>

            </Card>
                        <Card>
                <CardHeader>
                    <CardDescription>Aguardando</CardDescription>
                </CardHeader>
                <CardContent>
                    <CardTitle className="text-7xl flex  items-center justify-between  text-orange-400 font-extrabold">{countaguardando(repairs)} <Timer /></CardTitle>
                </CardContent>

            </Card>
                                    <Card>
                <CardHeader>
                    <CardDescription>Em Andamento</CardDescription>
                </CardHeader>
                <CardContent>
                    <CardTitle className="text-7xl flex  items-center justify-between  text-blue-400 font-extrabold">{countemandamento(repairs)} <LucideTimerReset /></CardTitle>
                </CardContent>

            </Card>

                                    <Card>
                <CardHeader>
                    <CardDescription>Concluido</CardDescription>
                </CardHeader>
                <CardContent>
                    <CardTitle className="text-7xl flex  items-center justify-between  text-emerald-400 font-extrabold">{countfinalizados(repairs)} <Smartphone /></CardTitle>
                </CardContent>

            </Card>
        </div>
    )
}