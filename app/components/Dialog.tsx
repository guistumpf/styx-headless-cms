'use client'

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@base-ui/react";
import { EllipsisVertical, Maximize2 } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import MapaLoja from "./Mapa";


type Props = {
    id: number
    numeroLoja: number
    nome: string
    latitude: string
    longitude: string
    numeroEndereco: number | null
    referencia: string
    complemento: string
};


export default function DialogFullScreen({ id, numeroLoja, nome, latitude, longitude, numeroEndereco, referencia, complemento }: Props) {
    return (
        <Dialog>
            <DropdownMenu>
                <DropdownMenuTrigger render={<Button />}>
                    <EllipsisVertical />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    {/* Base UI composition using the render prop */}
                    <DialogTrigger nativeButton={false} render={<DropdownMenuItem />}>
                        <Maximize2 /> FullScreen
                    </DialogTrigger>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                        <DropdownMenuItem>Editar</DropdownMenuItem>
                        <DropdownMenuItem>Apagar</DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="font-bold text-lg">
                        Informações da loja
                    </DialogTitle>
                    <DialogDescription>
                        <div className="text-black text-base">
                            <div>N° {numeroLoja}</div>
                            <div className="mt-1">
                                <h1>Nome: {nome}</h1>
                            </div>
                        </div>

                        <div className="mt-3 w-auto">
                            <h1 className="text-black text-lg font-bold">Endereço</h1>
                            <MapaLoja lat={latitude} lng={longitude} className="h-64 w-full" />
                        </div>

                        {numeroEndereco === null ? null : <><div className="mt-1 flex gap-9 text-black">
                            <div>
                                <h1 className="font-semibold">Número</h1>
                                <p>{numeroEndereco}</p>
                            </div>
                            {complemento === "" ? null
                                : <div className="items-start">
                                    <h1 className="font-semibold ">Complemento</h1>
                                    <p>{complemento}</p>
                                </div>}
                        </div>
                            <div className="mt-2 text-black">
                                {referencia === "" ? null : <div>
                                    <h1 className="font-semibold">Ponto de refêrencia</h1>
                                    <p className="font-sm">{referencia}</p>
                                </div>}
                            </div></>
                        }

                    </DialogDescription>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    );
}