import {z} from "zod";

export const formStatusSchema = z.object({
    status: z.enum(["aguardando", "recebido", "em_reparo", "em_diagnostico", "finalizado"]),
    descriptionsStatus: z.string().min(1, {message: "A descrição do status e obrigatorio"}),
})

export type FormStatusSchema = z.infer<typeof formStatusSchema>;