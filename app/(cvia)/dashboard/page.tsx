// app/(cvia)/dashboard/page.tsx

import { getReparos } from "@/app/actions/get-repairs";
import { CardDashBoard } from "@/components/CardDashBoard";
import { ContentReparos } from "@/components/ContentReparos";


export default async  function Dashboard() {
const reparos = await getReparos()
console.log(reparos)
  return (
  <div className="h-full w-full flex flex-col p-4 md:py-7 md:px-8.5">
    <CardDashBoard repairs={reparos ?? []} />
   
    <ContentReparos reparos={reparos as any} />

  </div>
  )
}
