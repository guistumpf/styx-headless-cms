"use client"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import BuscaEndereco from "./Autocomplete";
import { useEffect, useState } from "react";
import AdicionarInfo from "@/app/actions";
import MapaLoja from "./Mapa";

export default function Add() {
  const [numeroloja, setnum] = useState<number | null>(null)
  const [lojan, setloja] = useState("")
  const [numerolocal, setnumero] = useState<number | null>(null)
  const [complemento, setcomp] = useState("")
  const [referencia, setref] = useState("")
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);

  const [Open, SetOpen] = useState(false)

  if (Number.isNaN(numerolocal)) {
    setnumero(null)
  }
  
  useEffect(() => {
    if (!Open) {
      setLat(null)
      setLng(null)
    }
  }, [Open])

  function getValidationErrors() {
    if (numeroloja === null) return "Loja precisa de um número!";
    if (numeroloja <= 0) return "Número da loja não pode ser negativo ou igual a zero!";
    if (lat === null || lng === null) return "Selecione uma localização antes de salvar.";
    if (lojan.length < 3) return "Loja precisa de no mínimo 3 caracteres!";
    if (complemento.length > 25) return "Complemento não pode ter mais de 25 caracteres!";
    if (referencia.length > 150) return "Ponto de refêrencia não pode ter mais de 150 caracteres!";
    if (complemento && numerolocal == null) return "Complemento não pode existir sem um número!";

    return null
  }

  function ResetStates() {
    SetOpen(false)
    setnum(null)
    setloja("")
    setnumero(null)
    setcomp("")
    setref("")
    setLat(null)
    setLng(null)
  }

  async function adicionar() {
    const errorMessage = getValidationErrors();
    
    if (errorMessage) {
      alert(errorMessage);
      return;
    }

    await AdicionarInfo(
      numeroloja,
      numerolocal,
      lojan,
      referencia,
      lat!.toString(),
      lng!.toString(),
      complemento
    )
    alert("tarefa adicionada!")
    ResetStates()
  }

  return (
    <>
      <Dialog open={Open} onOpenChange={SetOpen} >
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle ><h1 className="font-semibold text-gray-800">Adicione uma nova loja</h1></DialogTitle>

            <DialogDescription>
              <div className="text-lg">
                <h1 className="font-bold text-black">Informações Básicas</h1>
              </div>
              <div className="flex items-center mt-1 gap-2">
                <div className=" flex flex-col items-start">
                  <span className="font-medium text-black">Nome da loja <span className="text-red-600">*</span></span>
                  <Input className="w-60 mt-0.5" placeholder="Ex: Loja Ingleses Florianópolis" value={lojan} onChange={(e) => setloja(e.target.value)} />
                </div>

                <div className="flex flex-col">
                  <span className="font-medium text-black">N° da loja <span className="text-red-600">*</span></span>
                  <Input className="w-25" type="number" onChange={(e) => setnum(e.target.valueAsNumber)} value={numeroloja ?? ""} placeholder="Ex: 1" />
                </div>
              </div>
              <div className="mt-3 text-lg">
                <h1 className="font-bold text-black">Localização</h1>

                <div className="">
                  <span className="text-sm text-black">Endereço</span>
                  <BuscaEndereco onSelecionar={({ lat, lng }) => {
                    setLat(lat);
                    setLng(lng);
                  }} />
                  {lat !== null && lng !== null && (
                    <div className="mt-2">
                      <MapaLoja
                        lat={lat}
                        lng={lng}
                        draggable
                        onDragEnd={(coords) => {
                          setLat(coords.lat);
                          setLng(coords.lng);
                        }}
                      />
                      <p className="text-xs text-black">*Mova o pin para maior precisão*</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-5 mt-1">

                  <div className="flex flex-col ">
                    <span className="text-sm text-black font-medium">Número <span className="text-red-600">*</span></span>
                    <Input type="number" className="w-25" placeholder="Ex: 123" value={numerolocal ?? ""} onChange={(e) => setnumero(e.target.valueAsNumber)} />
                  </div>

                  <div className="flex flex-col ">
                    <span className="text-sm text-black font-medium">Complemento (Opcional)</span>
                    <Input type="text" className="w-55" placeholder="Ex: AP 202 Bloco A" value={complemento} onChange={(e) => setcomp(e.target.value)} maxLength={25} />
                    <span className="text-xs text-gray-500">{25 - complemento.length} caracteres restantes</span>
                  </div>
                </div>

                <div className="mt-1">
                  <span className="text-sm text-black font-medium">Ponto de referência (Opcional)</span>
                  <Textarea placeholder={`Observações para facilitar o encontro da loja ${"  "}  Ex: Ao lado de uma fundação de idosos`} value={referencia} onChange={(e) => setref(e.target.value)} maxLength={150} />
                  <span className="text-xs text-gray-500">{150 - referencia.length} caracteres restantes</span>
                </div>
              </div>

              <div className="mt-3">
                <Button className="w-full" onClick={adicionar}>Adicionar Loja</Button>
              </div>


            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  )
}