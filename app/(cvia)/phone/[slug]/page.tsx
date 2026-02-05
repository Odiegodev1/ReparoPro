import { getSlug } from "@/app/actions/get-slug";
import { ButtonCopy } from "@/components/ButtonCopy";
import { ButtonVerPage } from "@/components/ButtonVerPage";
import { ButtonVoltar } from "@/components/ButtonVoltar";
import { FormStatus } from "@/components/FormStatus";
import { TimeLine } from "@/components/TimeLine";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { Camera, Copy, Link, PhoneCall, User } from "lucide-react";
import { notFound } from "next/navigation";

export default async function Phone({
    params,
}: {
    params:  Promise<{ slug: string }>
}) {
    const {slug} = await params
    const reparo = await getSlug({slug})
    if(!reparo){
        return notFound()
    }
    
    return (
        <div className="flex flex-col w-full h-full max-w-6xl mx-auto ">
           <ButtonVoltar />
            <main className="flex flex-col w-full">

                <div className="flex gap-7 w-full mt-8 ">
                    <Card className="w-full">
                        <CardHeader>
                            <div className="flex gap-2 items-center justify-between">
                                <Badge className="rounded-sm bg-zinc-300">#{reparo.publicSlug}</Badge>
                                <Badge className="rounded-sm bg-blue-300 border-2 border-blue-600">{reparo.status}</Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2.5">
                                <CardTitle className="text-4xl font-bold">{reparo.marca} {reparo.modelo}</CardTitle>
                                <CardDescription className="text-md">{reparo.descricao}</CardDescription>

                            </div>
                        </CardContent>
                        <CardFooter>
                             <div className="w-full md:max-w-85    flex items-center gap-7">
                                <ButtonCopy />

                                <ButtonVerPage  slug={reparo.publicSlug}/>

                             </div>
                        </CardFooter>

                    </Card>

                 <Card className="w-1/2 h-fit md:flex hidden">
                    <CardHeader>
                        <CardTitle className="flex items-center"><User /> Cliente</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CardDescription>Nome</CardDescription>
                        <CardTitle>{reparo.nome}</CardTitle>
                    </CardContent>
                    <CardFooter >
                    <div>
                            <CardDescription>Telefone</CardDescription>
                        <CardTitle className="flex">{reparo.telefone}</CardTitle>
                    </div>
                    </CardFooter>
                 </Card>
                </div>

                      <div className="flex gap-7 w-full mt-8 ">
                    <Card className="w-full">
                        <CardHeader>
                            
                              <CardTitle className="text-3xl font-bold">Atualizar Status</CardTitle>
                              <CardDescription>Atualize o status do reparo e adicione uma observação</CardDescription>
                            
                        </CardHeader>
                        <CardContent>
                            <FormStatus repairId={reparo.id} />
                        </CardContent>
                      

                    </Card>

                 <Card className="w-1/2 h-fit md:flex hidden">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Camera /> Fotos</CardTitle>
                    </CardHeader>
                    <CardContent>
                       <div className="flex gap-3 flex-col items-center justify-center">
                        <CardDescription>Nenhuma foto</CardDescription>
                        <Button>Adicionar foto</Button>
                       </div>
                    </CardContent>
                   
                 </Card>
                </div>

                <div className="flex gap-7 w-full mt-8">
                     <Card className="md:w-2/3 w-full">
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

                </div>


                

            </main>
            
        </div>
    );
}