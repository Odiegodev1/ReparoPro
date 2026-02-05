import { FormReparo } from "@/components/FormReparo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User } from "lucide-react";


export default function Create() {
    return (
        <div className="h-full w-full flex justify-center  mx-auto max-w-5xl  md:mt-20 mb-4">
            <Card className="w-3xl h-fit">
                <CardHeader>
                    <CardTitle className="text-3xl">Novo Reparo</CardTitle>
                    <CardDescription>Preencha os dados do cliente e do aparelho para criar uma nova ordem de serviço.</CardDescription>
                     <CardDescription className="flex items-center gap-3 mt-4"><User /> Dados do cliente</CardDescription>
                </CardHeader>
                <CardContent >
                   <FormReparo />
                </CardContent>

            </Card>
      
        </div>
    );
}