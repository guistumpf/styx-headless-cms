"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import type { CmsEntity } from "@/engine/entities";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

type TopbarProps = {
  entities: CmsEntity[];
};

export default function Topbar({ entities }: TopbarProps) {
  const pathname = usePathname();

  const currentEntity = entities.find(
    (entity) =>
      pathname === entity.path || pathname.startsWith(`${entity.path}/`)
  );

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1 cursor-pointer" />
      <Separator orientation="vertical" className="mr-2 h-4" />

      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-sm min-w-0"
      >
        {currentEntity ? (
          <>
            <Link
              href="/panel"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Painel
            </Link>
            <ChevronRight className="size-3.5 shrink-0 text-muted-foreground" />
            <span className="font-medium text-foreground truncate">
              {currentEntity.name}
            </span>
          </>
        ) : (
          <>
            <span className="text-muted-foreground">Painel</span>
            <ChevronRight className="size-3.5 shrink-0 text-muted-foreground" />
            <span className="font-medium text-foreground">Visão Geral</span>
          </>
        )}
      </nav>
    </header>
  );
}
