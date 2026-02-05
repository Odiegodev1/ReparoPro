"use client"
import { Link } from "lucide-react";
import { Button } from "./ui/button";
import { redirect } from "next/navigation";


interface ButtonVerPageProps {
    slug: string
}
export function ButtonVerPage({slug}: ButtonVerPageProps){
    function handleVerPage() {
       redirect(`/info/${slug}`)
        

    }
    return(
        <Button 
        onClick={handleVerPage}
        variant="outline" className="w-50 text-primary cursor-pointer">
                                    <Link className="mr-2 h-4 w-4" /> ver a pagina
                                </Button>
    )
}