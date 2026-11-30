"use client"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import BuscaEndereco from "../../../../components/estyx/AutocompleteMap";
import { useEffect, useState } from "react";
import AdicionarInfo from "@/app/(modules)/stores/(backend)/actions";
import MapaLoja from "../../../../components/estyx/Map";

export default function Add() {
  const [numeroloja, setnum] = useState<number | null>(null)
  const [nomeloja, setloja] = useState("")
  const [numerolocal, setnumero] = useState<number | null>(null)
  const [complemento, setcomp] = useState("")
  const [referencia, setref] = useState("")
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [Open, SetOpen] = useState(false)
  const [enviando, setEnviando] = useState(false)


  type ValidationResult =
    | { success: false; error: string }
    | { success: true; data: { lat: number; lng: number } }

  function validateForm(): ValidationResult {
    if (numeroloja === null) return { success: false, error: "Loja precisa de um número!" };
    if (numeroloja <= 0) return { success: false, error: "Número da loja não pode ser negativo" }
    if (nomeloja.length < 3) return { success: false, error: "Loja precisa de no mínimo 3 caracteres!" }
    if (complemento.length > 25) return { success: false, error: "Complemento não pode ter mais de 25 caracteres!" }
    if (referencia.length > 150) return { success: false, error: "Ponto de refêrencia não pode ter mais de 150 caracteres!" }
    if (complemento && numerolocal == null) return { success: false, error: "Complemento não pode existir sem um número!" }

    if (lat === null || lng === null) {
      return { success: false, error: "Selecione uma localização antes de salvar." }
    }

    return {
      success: true,
      data: { lat, lng }
    }
  }

  useEffect(() => {
    if (!Open) {
      setnum(null)
      setloja("")
      setnumero(null)
      setcomp("")
      setref("")
      setLat(null)
      setLng(null)
    }
  }, [Open])

  function handleOpenChange(newOpen: boolean, eventDetails: { reason: string; cancel: () => void }) {
    if (!newOpen) {
      if (eventDetails.reason === "outside-press") {
        eventDetails.cancel()
        return
      }

      const temDadosPreenchidos =
        nomeloja !== "" ||
        numeroloja !== null ||
        numerolocal !== null ||
        complemento !== "" ||
        referencia !== "" ||
        lat !== null

      if (temDadosPreenchidos) {
        const confirmar = window.confirm("Tem certeza que deseja fechar? Os dados preenchidos serão perdidos.")
        if (!confirmar) {
          eventDetails.cancel()
          return
        }
      }
    }

    SetOpen(newOpen)
  }

  async function adicionar() {
    const validation = validateForm()

    if (!validation.success) {
      alert(validation.error);
      return;
    }
    setEnviando(true)
    try {
      await AdicionarInfo(
        numeroloja,
        numerolocal,
        nomeloja,
        referencia,
        validation.data.lat.toString(),
        validation.data.lng.toString(),
        complemento
      )
      alert("Unidade Adicionada!")
      SetOpen(false)
    } catch (err) {
      console.error("Erro ao adicionar unidade:", err)
      alert("Erro ao adicionar unidade. Tente novamente.")
    } finally {
      setEnviando(false)
    }

  }

  return (
    <>
      <Dialog open={Open} onOpenChange={handleOpenChange}>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent className="sm:max-w-md lg:max-w-3xl max-h-[90vh] overflow-y-auto lg:overflow-visible">
          <DialogHeader>
            <DialogTitle>
              <h1 className="font-semibold text-gray-800 text-xl">Adicione uma nova unidade</h1>
            </DialogTitle>

            <DialogDescription>
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">

                {/* COLUNA ESQUERDA: formulário */}
                <div className="space-y-5">

                  {/* Informações Básicas */}
                  <div>
                    <h2 className="text-lg font-bold text-black border-b pb-1 mb-3">Informações Básicas</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3">
                      <div className="flex flex-col gap-1">
                        <Label htmlFor="nome-unidade" className="font-medium text-black text-sm">
                          Nome da unidade <span className="text-red-600">*</span>
                        </Label>
                        <Input
                          id="nome-unidade"
                          placeholder="Ex: Loja Ingleses Florianópolis"
                          value={nomeloja}
                          onChange={(e) => setloja(e.target.value)} />
                      </div>

                      <div className="flex flex-col gap-1 w-full sm:w-24">
                        <Label htmlFor="numero-unidade" className="font-medium text-black text-sm">
                          N° da unid. <span className="text-red-600">*</span>
                        </Label>
                        <Input
                          id="numero-unidade"
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          onKeyDown={bloquearNaoNumerico}
                          onChange={(e) => {
                            const somenteNumeros = e.target.value.replace(/\D/g, "")
                            setnum(somenteNumeros === "" ? null : Number(somenteNumeros))
                          }}
                          value={numeroloja ?? ""}
                          placeholder="Ex: 1"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Localização */}
                  <div>
                    <h2 className="text-lg font-bold text-black border-b pb-1 mb-3">Localização</h2>
                    <div className="flex flex-col gap-1">
                      <Label className="text-sm text-black font-medium">
                        Endereço <span className="text-red-600">*</span>
                      </Label>
                      <BuscaEndereco
                        onSelecionar={({ lat, lng }) => {
                          setLat(lat);
                          setLng(lng);
                        }} />
                      <p className="text-xs text-gray-400 mt-1">
                        A localização exibida no mapa é definida pelo endereço buscado e pelo pin, arraste o pin para maior precisão.
                      </p>
                    </div>
                  </div>

                  {/* Detalhes do endereço */}
                  <div>
                    <h2 className="text-lg font-bold text-black border-b pb-1 mb-3">Detalhes do endereço</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-3">
                      <div className="flex flex-col gap-1 w-full sm:w-24">
                        <Label htmlFor="numero-local" className="text-sm text-black font-medium">
                          Número
                        </Label>
                        <Input
                          id="numero-local"
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          onKeyDown={bloquearNaoNumerico}
                          placeholder="Ex: 123"
                          value={numerolocal ?? ""}
                          onChange={(e) => {
                            const somenteNumeros = e.target.value.replace(/\D/g, "")
                            setnumero(somenteNumeros === "" ? null : Number(somenteNumeros))
                          }}
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <Label htmlFor="complemento" className="text-sm text-black font-medium">
                          Complemento (Opcional)
                        </Label>
                        <Input
                          id="complemento"
                          type="text"
                          placeholder="Ex: AP 202 Bloco A"
                          value={complemento}
                          onChange={(e) => setcomp(e.target.value)}
                          maxLength={25} />
                        <span className="text-xs text-gray-500">{25 - complemento.length} caracteres restantes</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 mt-3">
                      <Label htmlFor="referencia" className="text-sm text-black font-medium">
                        Ponto de referência (Opcional)
                      </Label>
                      <Textarea
                        id="referencia"
                        placeholder={`Observações para facilitar o encontro da unidade ${"               "}Ex: Ao lado de uma fundação de idosos`}
                        value={referencia}
                        onChange={(e) => setref(e.target.value)}
                        maxLength={150} />
                      <span className="text-xs text-gray-500">{150 - referencia.length} caracteres restantes</span>
                    </div>
                  </div>

                  <Button className="w-full" onClick={adicionar} disabled={enviando}>
                    {enviando ? "Adicionando..." : "Adicionar Unidade"}
                  </Button>
                </div>

                {/* preview do mapa */}
                <div className="lg:sticky lg:top-0 lg:self-start">
                  <span className="text-sm text-black font-medium">Preview</span>
                  <div className="mt-1 rounded-lg  bg-gray-50 h-48 lg:h-full lg:min-h-70 flex items-center justify-center overflow-hidden">
                    {lat !== null && lng !== null ? (
                      <MapaLoja
                        lat={lat}
                        lng={lng}
                        draggable
                        onDragEnd={(coords) => {
                          setLat(coords.lat);
                          setLng(coords.lng);
                        }}
                      />
                    ) : (
                      <p className="text-xs text-gray-400 text-center px-4">
                        Oi! Seu mapa vai aparecer aqui! 👀<br />
                        Selecione um endereço para ver o preview
                      </p>
                    )}
                  </div>
                  {lat !== null && lng !== null && (
                    <p className="text-xs text-black mt-1">*Arraste o pin ou clique no mapa para maior precisão*</p>
                  )}
                </div>

              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  )
}

function bloquearNaoNumerico(e: React.KeyboardEvent<HTMLInputElement>) {
  const permitidas = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Home", "End", "Enter"]
  if (permitidas.includes(e.key)) return
  if (!/^[0-9]$/.test(e.key)) e.preventDefault()
}