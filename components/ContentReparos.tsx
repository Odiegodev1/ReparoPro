"use client"

import { useMemo, useState } from "react"
import { BadgeLink } from "./BadgeLink"
import { Input } from "./ui/input"
import { Reparocard } from "./reparocard"
import Link from "next/link"

interface ReparoProps {
  id: string
  nome: string
  telefone: string
  marca: string
  modelo: string
  descricao: string
  status: RepairStatus
  publicSlug: string
  createdAt: Date
}

interface ReparosProps {
  reparos: ReparoProps[]
}

type RepairStatus =
  | "recebido"
  | "em_diagnostico"
  | "aguardando"
  | "em_reparo"
  | "finalizado"



type StatusFilter = "todos" | RepairStatus

export function ContentReparos({ reparos }: ReparosProps) {
  const [status, setStatus] = useState<StatusFilter>("todos")
  const [search, setSearch] = useState("")


const filteredReparos = useMemo(() => {
  return reparos.filter((reparo) => {
    const matchStatus =
      status === "todos" ? true : reparo.status === status

    const searchValue = search.toLowerCase()

    const matchSearch =
      reparo.nome.toLowerCase().includes(searchValue) ||
      reparo.marca.toLowerCase().includes(searchValue) ||
      reparo.modelo.toLowerCase().includes(searchValue)

    return matchStatus && matchSearch
  })
}, [reparos, status, search])

  return (
    <div className="flex w-full flex-col space-y-3 mt-20">
      <Input
  className="h-12 text-white"
  placeholder="Buscar cliente ou aparelho"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

      
   

      <BadgeLink active={status} onChange={setStatus } />

      <div className="mt-6 rounded-md border p-4">

        <Reparocard reparos={ filteredReparos } />
     
      </div>
    </div>
  )
}
