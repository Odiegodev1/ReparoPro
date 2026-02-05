import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import {
  Package,
  Search,
  Clock,
  Wrench,
  CheckCircle
} from "lucide-react"
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatStatus(status: string) {
  const map: Record<string, string> = {
    recebido: "Recebido",
    em_diagnostico: "Diagnóstico iniciado",
    aguardando: "Aguardando",
    em_reparo: "Serviço iniciado",
    finalizado: "Serviço finalizado",
  }

  return map[status] ?? status
}
export function getStatusUI(status: string) {
  switch (status) {
    case "recebido":
      return {
        icon: Package,
        color: "bg-zinc-300 text-zinc-900"
      }

    case "em_diagnostico":
      return {
        icon: Search,
        color: "bg-blue-500 text-white"
      }

    case "aguardando":
      return {
        icon: Clock,
        color: "bg-yellow-500 text-black"
      }

    case "em_reparo":
      return {
        icon: Wrench,
        color: "bg-orange-500 text-white"
      }

    case "finalizado":
      return {
        icon: CheckCircle,
        color: "bg-green-500 text-white"
      }

    default:
      return {
        icon: Clock,
        color: "bg-zinc-400 text-white"
      }
  }
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date)
}
