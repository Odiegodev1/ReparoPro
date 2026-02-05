import { getSlug } from "@/app/actions/get-slug"
import { TimeLine } from "@/components/TimeLine"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { prisma } from "@/lib/prisma"
import { formatDate, formatStatus } from "@/lib/utils"
import { CheckCircle, Shield, Smartphone } from "lucide-react"
import { notFound } from "next/navigation"

export default async function Info({
  params,
}: {
  params:  Promise<{ slug: string }>
}) {
  
const {slug} = await params
const reparo = await getSlug({slug})

if(!reparo){
  return notFound()
}


const isCompleted = reparo.status === "finalizado" || reparo.status === "finalizado com defeito"
const lastUpdate = reparo.repairUpdate.map((update) => update.description)[reparo.repairUpdate.length - 1]

  return (
    <div className="min-h-screen flex flex-col  w-full items-center mt-10 ">
      <div className="container py-6 md:py-10 md:max-w-2xl px-4">
        {/* Trust banner */}
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-6">
          <Shield className="h-4 w-4 text-primary" />
          <span>Acompanhamento seguro do seu Aparelho</span>
        </div>

        {/* Status card */}
        <Card className="mb-6 overflow-hidden">
          <div className={`h-2 ${isCompleted ? 'bg-status-completed' : 'bg-status-progress'}`} />
          <CardHeader className="text-center pb-4">
            <div className="text-xs font-mono text-muted-foreground bg-muted inline-block px-3 py-1 rounded-full mx-auto mb-4">
              Código: {reparo.publicSlug}
            </div>
            <CardTitle className="text-2xl sm:text-3xl mb-2">
              {reparo.marca} {reparo.modelo}
            </CardTitle>
            <div className="flex justify-center">
              <Badge className="text-sm">{reparo.status}</Badge>
            </div>
          </CardHeader>
          <CardContent className="text-center pb-6">
            <p>{lastUpdate}</p>

           

            {isCompleted && (
              <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-status-completed-bg rounded-lg">
                <CheckCircle className="h-4 w-4 text-status-completed" />
                <span className="text-sm text-status-completed-foreground font-medium">
                  {reparo.status === 'completed' 
                    ? 'Pronto para retirada!' 
                    : 'Aparelho entregue'}
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Problem description */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Problema Informado</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{reparo.descricao}</p>
          </CardContent>
        </Card>

         <Card className="">
          <CardHeader>
            <CardTitle className="text-lg">Histórico do Reparo</CardTitle>
            <CardDescription>
              Acompanhe cada etapa do processo de reparo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TimeLine  repairUpdate={reparo.repairUpdate}   />
          </CardContent>
        </Card>
        <div className="text-center mt-4">
          <h1 className="text-white/40">Data de Entrada: {formatDate(reparo.createdAt)}</h1>
          
        </div>


      </div>
    </div>
  )
}
