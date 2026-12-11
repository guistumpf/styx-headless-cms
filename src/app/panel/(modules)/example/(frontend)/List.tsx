import { ExternalLink, Store as ExampleIcon } from "lucide-react";
import EntityPageShell from "@/components/estyx/EntityPageShell";
import MapaLoja from "@/components/estyx/Map";
import ActionsDrop from "@/components/estyx/ActionsElipsis";
import { Card, CardContent } from "@/components/ui/card";
import type { Example } from "../(backend)/entity";
import { removeExample } from "../(backend)/actions";
import ExampleForm from "./Form";

type ExampleListProps = {
  title: string;
  examples: Example[];
};

export default function ExampleList({ title, examples }: ExampleListProps) {
  return (
    <EntityPageShell
      title={title}
      count={examples.length}
      action={<ExampleForm />}
      emptyIcon={<ExampleIcon className="h-8 w-8 text-muted-foreground mb-2" />}
      emptyTitle="Nenhuma unidade cadastrada"
      emptyDescription='Clique em "Nova Unidade" acima para cadastrar a primeira.'
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 w-full">
        {examples.map((example) => (
          <Card
            key={example.id}
            className="overflow-hidden hover:shadow-md transition-shadow"
          >
            <CardContent className="flex gap-4 p-4">
                  <h1>{example.nome}</h1>
                   
                  <ActionsDrop
                    id={example.id}
                    onDelete={removeExample}
                    editDialog={<ExampleForm example={example} />}
                  />
            </CardContent>
          </Card>
        ))}
      </div>
    </EntityPageShell>
  );
}
