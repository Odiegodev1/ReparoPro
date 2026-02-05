"use client"
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { formReparoSchema, FormReparoSchema } from "@/app/schema/formreparoschema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "radix-ui";
import { Input } from "./ui/input";
import { CardDescription } from "./ui/card";
import { FileText, Smartphone } from "lucide-react";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { createRepair } from "@/app/actions/create-repair";
import { toast } from "sonner";



export function FormReparo(){
    const form = useForm<FormReparoSchema>({
        resolver: zodResolver(formReparoSchema),
        defaultValues:{
            nome: "",
            telefone: "",
            marca: "",
            modelo: "",
            descricao: "",
        }
    })
    async function handlereparo(data: FormReparoSchema) {
        const res = await createRepair(data)
        if(res.error){
            return toast.error(res.error)
        }
        toast.success("Reparo criado com sucesso")
        return form.reset()
    }
    return(
      <Form {...form}>
        <form className="space-y-5" onSubmit={form.handleSubmit(handlereparo)}>
                <FormField
                    control={form.control}
                    name="nome"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-md">Nome do Cliente</FormLabel>
                            <FormControl>
                                <Input placeholder="EX: Diego Santos" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                 <FormField
                    control={form.control}
                    name="telefone"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-md">Telefone</FormLabel>
                            <FormControl>
                                <Input placeholder="(XX) XXXXX-XXXX" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <CardDescription className="flex items-center gap-3"><Smartphone />Dados do aparelho</CardDescription>
                <div className="flex items-center w-full gap-10">
                       <FormField
                    control={form.control}
                    name="marca"
                    render={({ field }) => (
                        <FormItem className="w-full">
                            <FormLabel className="text-md">Marca</FormLabel>
                            <FormControl>
                                <Input placeholder="Iphone" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                   <FormField
                    control={form.control}
                    name="modelo"
                    render={({ field }) => (
                        <FormItem className="w-full">
                            <FormLabel className="text-md">Modelo</FormLabel>
                            <FormControl>
                                <Input placeholder="iphone 17 pro" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                    
                   
                     
               
                </div>
                <CardDescription className="flex items-center gap-3"><FileText /> Descreva o problema</CardDescription>
                   <FormField
                    control={form.control}
                    name="descricao"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-md">Descrição do problema</FormLabel>
                            <FormControl>
                               <Textarea
                                placeholder="Descreva o problema informado pelo cliente..."
                                className="h-35 resize-none"
                                {...field}
                            />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button className="h-15 w-full text-white text-md font-semibold bg-blue-500" >Criar reparo e gera link</Button>


        </form>
        
      </Form>
    )
}