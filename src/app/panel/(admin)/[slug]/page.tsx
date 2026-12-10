import { notFound } from "next/navigation";
import { getEntityBySlug } from "@/engine/entities";
import { renderEntityView } from "@/engine/registry";

export default async function EntityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entity = await getEntityBySlug(slug);

  if (!entity) {
    notFound();
  }

  return await renderEntityView(entity);
}
