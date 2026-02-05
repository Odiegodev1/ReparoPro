import { cva } from "class-variance-authority";
import { Badge } from "./ui/badge";
import Link from "next/link";

type RepairStatus =
  | "recebido"
  | "em_diagnostico"
  | "aguardando"
  | "em_reparo"
  | "finalizado"

  type StatusFilter = "todos" | RepairStatus

type BadgeLinkProps = {
  active: StatusFilter
  onChange: (status: StatusFilter) => void
}

export function BadgeLink({active, onChange}: BadgeLinkProps){
    

const badges: { label: string; value: StatusFilter }[] = [
   { label: "Todos", value: "todos" },
  { label: "Recebido", value: "recebido" },
  { label: "Diagnóstico", value: "em_diagnostico" },
  { label: "Aguardando", value: "aguardando" },
  { label: "Em Reparo", value: "em_reparo" },
  { label: "Finalizados", value: "finalizado" },
]



    return(
      <div className="md:flex hidden gap-2">
      {badges.map((item) => (
        <Badge
          key={item.value}
          variant={active === item.value ? "default" : "secondary"}
          className="cursor-pointer "
          onClick={() => onChange(item.value as StatusFilter)}
        >
          {item.label}
        </Badge>
      ))}
    </div>
    )
}