import type { CmsEntity } from "./entities";
import DynamicEntityView from "../components/estyx/DefaultEntityView";
import StoresList from "@/app/panel/(modules)/stores/(frontend)/List";

type EntityRenderer = (entity: CmsEntity) => React.ReactNode;

// Apenas entidades que exigem UI altamente customizada (ex: Mapa Leaflet) ficam aqui.
// Todas as outras entidades cadastradas em admin.entity usam DynamicEntityView automaticamente.
const CUSTOM_RENDERERS: Record<string, EntityRenderer> = {
  lojas: (entity) => <StoresList entity={entity} />,
};

export function renderEntityView(entity: CmsEntity): React.ReactNode {
  const custom =
    CUSTOM_RENDERERS[entity.slug] ?? CUSTOM_RENDERERS[entity.tableName];
  if (custom) {
    return custom(entity);
  }
  return <DynamicEntityView entity={entity} />;
}
