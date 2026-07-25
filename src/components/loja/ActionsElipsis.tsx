import { Button } from "../ui/button"
import { EllipsisVertical, Maximize2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu"

export default function ActionsDrop() {


    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="outline" size="icon" className="cursor-pointer" />}>
                    <EllipsisVertical className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                        <DropdownMenuItem>Editar</DropdownMenuItem>
                        <DropdownMenuItem>Apagar</DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        </>
    )
}