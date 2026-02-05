import { Calendar, Smartphone, User } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import Link from "next/link";
interface ReparoProps{
    id: string;
    nome: string;
    telefone: string;
    marca: string;
    modelo: string;
    descricao: string;
    status: string;
    publicSlug: string;
    createdAt: Date
}

interface reparosProps{
    reparos: ReparoProps[]
}

export function Reparocard({reparos}:reparosProps) {
    console.log(reparos)
    function formatDate(createdAt: Date) {
  const diffMs = Date.now() - new Date(createdAt).getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays <= 0) return "hoje"
  if (diffDays === 1) return "há 1 dia"
  return `há ${diffDays} dias`
}

function formatedstatus(status: string) {
  switch (status) {
    case "recebido":
      return "Recebido"
    case "aguardando":
      return "⏳ Aguardando"
    case "em_reparo":
      return "🔧 Em Reparo"
    case "em_diagnostico":
      return "🔧 Diagnóstico"
    case "finalizado":
      return "✅ Finalizados"
    default:
      return "🔧 Em andamento"
  }
}




    
    return (
        <div className="mt-4 overflow-auto mb-6 w-full">
          {reparos.map((reparo) => (
           <Link key={reparo.id} href={`/phone/${reparo.publicSlug}`}>
              <Card key={reparo.id} className="mb-5 ">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-5">
                            <CardDescription>#{reparo.publicSlug}</CardDescription>
                            <Badge className="rounded-md border-blue-500 bg-blue-500/40 text-white">{formatedstatus(reparo.status)}</Badge>
                        </div>
                        <CardDescription className="md:flex hidden items-center gap-3"><Calendar/> {formatDate(reparo.createdAt as any)} </CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="space-y-2">
                    <CardTitle className="flex items-center gap-2 text-2xl font-bold"><Smartphone className="size-7" strokeWidth={2.5} /> {reparo.marca} </CardTitle>
                    
                    <CardDescription className="flex gap-2  items-center"><User /> {reparo.nome} </CardDescription>
                    <CardDescription className="flex items-center gap-2" >Modelo: {reparo.modelo}</CardDescription>


                </CardContent>
                <CardFooter>
                    <CardDescription className="text-xs text-center w-full">{reparo.descricao}</CardDescription>
                </CardFooter>

            </Card>
           </Link>
           ))}
                 
        </div>


    )}