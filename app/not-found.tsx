import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AlertTriangle } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-screen text-white flex-col items-center justify-center bg-background px-6 text-center">
      <div className="flex flex-col items-center gap-6 max-w-md">
        
        <div className="flex size-20 items-center justify-center rounded-full bg-zinc-800">
          <AlertTriangle className="size-10 text-yellow-400" />
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight">
          Página não encontrada
        </h1>

        <p className="text-muted-foreground">
          O link pode estar incorreto, expirado ou o reparo não existe.
        </p>

        <div className="flex gap-3">
          <Button asChild>
            <Link href="/">
              Voltar para o início
            </Link>
          </Button>

          <Button variant="outline" asChild>
            <Link href="/dashboard">
              Ir para o painel
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
