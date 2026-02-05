import {z} from "zod";

export const formReparoSchema = z.object({
    nome: z.string().min(1, {message: "O nome é obrigatório"}),
    telefone: z.string().min(1, {message: "O telefone é obrigatório"}),
    marca: z.string().min(1, {message: "A marca é obrigatória"}),
    modelo: z.string().min(1, {message: "O modelo é obrigatório"}),
    descricao: z.string().min(1, {message: "A descrição é obrigatória"}),
})
export type FormReparoSchema = z.infer<typeof formReparoSchema>