"use client"

import { useForm } from "react-hook-form"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form"
import { formStatusSchema, FormStatusSchema } from "@/app/schema/formstatusSchema"
import { zodResolver } from "@hookform/resolvers/zod"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Textarea } from "./ui/textarea"
import { Button } from "./ui/button"
import { updateRepairStatus } from "@/app/actions/cretae-repair-status"
import { da } from "zod/v4/locales"
import { toast } from "sonner"

interface FormStatusProps{
    repairId: string
}
export function FormStatus({repairId}: FormStatusProps){
    const form = useForm<FormStatusSchema>({
        resolver: zodResolver(formStatusSchema),
        defaultValues:{
            status: "recebido",
            descriptionsStatus: "",
        }
    })
    async function handlestatus(data: FormStatusSchema){
        const res = await updateRepairStatus(repairId, data)
       if(res.error){
       toast.error(res.error)
       form.reset()
       }
       toast.success("Status Atualizado")
       return form.reset()
    }
    return(
        <Form {...form}>
            <form onClick={form.handleSubmit(handlestatus)} className="space-y-5">
                <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-md">Escolher Status</FormLabel>
                            <FormControl>
                                <Select 
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    value={field.value}
                                >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Escolher Status" />
                                </SelectTrigger>
                                <SelectContent >
                                    <SelectItem value="recebido">Recebido</SelectItem>
                                    <SelectItem value="em_diagnostico">Em Diagnostico</SelectItem>
                                    <SelectItem value="aguardando">Aguardando</SelectItem>
                                    <SelectItem value="em_reparo">Em Reparo</SelectItem>
                                    <SelectItem value="finalizado">Finalizados</SelectItem>
                                </SelectContent>

                            </Select>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        
                    )}
                />

                <FormField
                control={form.control}
                name="descriptionsStatus"
                render={({field}) => (
                    <FormItem>
                        <FormLabel className="text-md">Descrição do Status</FormLabel>
                        <FormControl>
                            <Textarea placeholder="Descricão do Status" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>

                <Button type="submit">Enviar</Button>

            </form>
        </Form>
        
    )
}