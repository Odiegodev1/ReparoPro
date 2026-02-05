"use client"
import { Copy } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";


export function ButtonCopy(){
    function handleCopy() {
        navigator.clipboard.writeText(window.location.href);
        toast.success("Link copiado para a área de transferência");
    }
    return(
        <Button 
        onClick={handleCopy}
        variant="outline" className="w-50 md:flex hidden text-primary cursor-pointer">
                                    <Copy className="mr-2 h-4 w-4" /> Copiar link
                                </Button>
    )
}