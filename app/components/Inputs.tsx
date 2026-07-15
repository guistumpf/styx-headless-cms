"use client"
import { Input } from "@/components/ui/input";
import { useState } from "react";
const [numeroloja, setnum] = useState("")
const [lojan, setloja] = useState("")
export default function Nomeloja(lojanome: string) {
    lojanome = lojan
    return (
    <>
    <Input className="w-60 mt-0.5" placeholder="Ex: Loja Ingleses Florianópolis" value={lojan} onChange={(e) => setloja(e.target.value)} />
    </>
    )
}

export function numerodaloja(){
return(
    <>
    </>
)
}


