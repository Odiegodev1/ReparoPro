"use client"
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";

export function ButtonVoltar(){
    const router = useRouter();
    function handleVoltar(){
       return router.back();
    }
    return(
         <Button 
            onClick={handleVoltar}
            variant="outline" className="w-40 text-primary cursor-pointer">
                Voltar
            </Button>
    )
}