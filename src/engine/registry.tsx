import { getEntityColumns, type CmsEntity } from "./entities";
import { Table as DbTable, type RawRow } from "@/db/query";
import DefaultEntityView from "@/components/estyx/DefaultEntityView";
import StoresList from "@/app/panel/(modules)/stores/(frontend)/List";
import { createStoresTable } from "@/app/panel/(modules)/stores/(backend)/db";
import { createExampleTable } from "@/app/panel/(modules)/example/(backend)/db";
import ExampleList from "@/app/panel/(modules)/example/(frontend)/List";

type EntityRenderer = (
  entity: CmsEntity
) => Promise<React.ReactNode> | React.ReactNode;

// Apenas entidades que exigem UI altamente customizada (ex: Mapa Leaflet) ficam aqui.
// O próprio motor busca os registros no banco e entrega apenas props limpas para o Front.
const CUSTOM_RENDERERS: Record<string, EntityRenderer> = {
  lojas: async (entity) => {
    const stores = await createStoresTable(entity).getAll();
    return <StoresList title={entity.name} stores={stores} />;
  },
  example: async (entity) => {
    const examples = await createExampleTable(entity).getAll();
    return <ExampleList title={entity.name} examples={examples} />;
  },
};

export async function renderEntityView(
  entity: CmsEntity
): Promise<React.ReactNode> {
  const custom =
    CUSTOM_RENDERERS[entity.slug] ?? CUSTOM_RENDERERS[entity.tableName];
  if (custom) {
    return custom(entity);
  }

  const dbTable = new DbTable<RawRow>(entity.fullTableName, (row) => row);
  const [columns, rows] = await Promise.all([
    getEntityColumns(entity),
    dbTable.getAll(),
  ]);

  return (
    <DefaultEntityView
      title={entity.name}
      tableName={entity.fullTableName}
      columns={columns}
      rows={rows}
    />
  );
}
