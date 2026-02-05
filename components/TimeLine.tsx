import { formatDate, formatStatus, getStatusUI } from "@/lib/utils"

import { Badge } from "@/components/ui/badge"

interface RepairUpdate {
  id: string
  status: string
  description: string
  createdAt: Date
}

interface TimeLineProps {
  repairUpdate: RepairUpdate[]
}

export function TimeLine({ repairUpdate }: TimeLineProps) {
  if (!repairUpdate || repairUpdate.length === 0) {
    return (
      <p className="text-sm text-zinc-400">
        Nenhuma atualização registrada
      </p>
    )
  }

  return (
    <div className="relative">
      {/* Linha central */}
      <div className="absolute left-5 top-0 h-full w-[2px] bg-zinc-300" />

      <div className="space-y-10">
        {repairUpdate.map((update, index) => {
          const { icon: Icon, color } = getStatusUI(update.status)
          const isCurrent = index === repairUpdate.length - 1

          return (
            <div
              key={update.id}
              className="grid grid-cols-[40px_1fr] gap-4"
            >
              {/* Ícone */}
              <div className="relative z-10 flex justify-center">
                <div
                  className={`size-10 rounded-full flex items-center justify-center ${color}`}
                >
                  <Icon className="size-5" />
                </div>
              </div>

              {/* Conteúdo */}
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-black">
                    {formatStatus(update.status)}
                  </h1>

                  {isCurrent && (
                    <Badge className="bg-green-600 text-white">
                      Status atual
                    </Badge>
                  )}
                </div>

                <p className="text-sm text-zinc-200">
                  {update.description}
                </p>

                <p className="text-xs font-light text-zinc-400">
                  {formatDate(update.createdAt)}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
