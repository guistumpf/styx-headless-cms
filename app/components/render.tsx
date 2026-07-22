import { sql } from "drizzle-orm";
import { db } from "../db";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Add from "./Adicionar";
import MapaLoja from "./Mapa";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Ellipsis, EllipsisVertical, Maximize } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";

export default async function Render() {

  const view = await db.execute(sql`SELECT * FROM "lojas"`)
  const realrender = view as unknown as Array<{
    id: number
    numeroLoja: number
    nome: string
    latitude: string
    longitude: string
    numeroEndereco: number
    referencia: string
    complemento: string
  }>


  return (
    <>
      <Add />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5 max-w-3xl mx-auto px-4 w-full">

        {realrender.map(({ id, numeroLoja, nome, latitude, longitude, numeroEndereco, referencia, complemento }) => (

          <Card key={id}>
            <CardHeader>
              <CardTitle className="font-semibold text-lg">{nome} 
                <p className="font-medium text-sm">N° {numeroLoja}</p>
              </CardTitle>
              <CardDescription>
                <Dialog>
                  <DialogTrigger render={<Button variant="outline" size="icon" />}>
                    <Maximize />
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="font-bold text-lg">Informações da loja</DialogTitle>
                      <DialogDescription>
                        <div className="text-black text-base">
                          <div >
                            N° {numeroLoja}
                          </div>
                          <div className="mt-1">
                            <h1 className="">Nome: {nome}</h1>
                          </div>
                        </div>

                        <div className="mt-3 w-auto">
                          <h1 className="text-black text-lg font-bold">Endereço</h1>
                          <MapaLoja lat={latitude} lng={longitude} className="w-full h-64 rounded-sm" />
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
                </Dialog></CardDescription>
              <CardAction><DropdownMenu>
  <DropdownMenuTrigger render={<Button variant="outline" />}>
<EllipsisVertical /> 
 </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuGroup>
      <DropdownMenuLabel>My Account</DropdownMenuLabel>
      <DropdownMenuItem>Profile</DropdownMenuItem>
      <DropdownMenuItem>Billing</DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuItem>Team</DropdownMenuItem>
      <DropdownMenuItem>Subscription</DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu></CardAction>
            </CardHeader>
            <CardContent>
              <div>
                <h1 className="text-base font-bold mb-1">Endereço</h1>
                <MapaLoja lat={latitude} lng={longitude} />

              </div>
              {numeroEndereco === null ? null : <><div className="mt-1 flex gap-9">
                <div>
                  <h1 className="font-semibold">Número</h1>
                  <p>{numeroEndereco}</p>
                </div>
                {complemento === "" ? null : <div className="items-start">
                  <h1 className="font-semibold">Complemento</h1>
                  <p>{complemento}</p>
                </div>}



              </div>
                <div className="mt-2">
                  {referencia === "" ? null : <div>
                    <h1 className="font-semibold">Ponto de refêrencia</h1>
                    <p className="font-sm">{referencia}</p>
                  </div>}
                </div></>
              }


            </CardContent>
          </Card>


        ))}
      </div>
    </>
  )

}