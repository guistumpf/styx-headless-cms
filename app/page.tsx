import { Dialog, DialogContent, DialogDescription,  DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import GoogleAutocomplete from "./components/Autocomplete";
import BuscaEndereco from "./components/Autocomplete";

export default function Home() {
  return (
  <>
  <Dialog>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle ><h1 className="font-semibold text-gray-800">Adicione uma nova loja</h1></DialogTitle>
        
      <DialogDescription>
     <div className="text-lg">
      <h1 className="font-bold text-black">Informações Básicas</h1>
     </div>
     <div className="flex items-center mt-1 gap-2">
      <div className=" flex flex-col">
        <span className="font-medium text-black">Nome da loja</span>
      <Input className="w-60"/>
      </div>

      <div className="flex flex-col">
<span className="font-medium text-black">N° da loja</span>
<Input className="w-25"type="number"/>
      </div>
     </div>
<div className="mt-2 text-lg">
  <h1 className="font-bold text-black">Localização</h1>
 <BuscaEndereco/>
</div>

      </DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>
  </>
  );
}

