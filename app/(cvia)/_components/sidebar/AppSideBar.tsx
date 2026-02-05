import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from "@/components/ui/sidebar"
import { File } from "lucide-react"
import { ComponentProps } from "react"
import { NavItems } from "./NavItems"

type AppSideBarProps =  ComponentProps<typeof Sidebar>
export function AppSideBar({...props}: AppSideBarProps){
    return(
        <Sidebar collapsible="icon" {...props}>
            <SidebarHeader className="py-4">
                 <div className="sm:hidden group-data-[state=expanded]:block">

                     <div className="w-full flex items-center max-w-[250px] mx-auto pt-3 gap-4 ">
                        <div className="size-10 rounded-md  flex items-center justify-center bg-zinc-800"><File  strokeWidth={2}  className="size-6 text-white" /></div>
                        <h1 className="text-xl font-bold">Reparo Pro</h1>
                   </div>

                 
                  </div>
                    <div className="w-full  items-center max-w-[150px] mx-auto pt-3 gap-4 hidden group-data-[state=collapsed]:block ">
                        <div className="size-8 rounded-md  flex items-center justify-center bg-zinc-800"><File  strokeWidth={2}  className="size-6 text-white" /></div>
                        
                   </div>

            </SidebarHeader>
            <SidebarContent>
                <NavItems />
            </SidebarContent>
            <SidebarFooter>
               ////
            </SidebarFooter>
            <SidebarRail  />


        </Sidebar>

    )
}