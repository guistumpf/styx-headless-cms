"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Database, Layers, LayoutDashboard } from "lucide-react";
import type { CmsEntity } from "@/engine/entities";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Cube } from "@boxicons/react";

type AppSidebarProps = {
  entities: CmsEntity[];
};

export default function AppSidebar({ entities }: AppSidebarProps) {
  const pathname = usePathname();

  function isRouteActive(href: string) {
    if (href === "/panel") return pathname === "/panel";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/panel" />}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <Layers className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">Styx</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Painel</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={isRouteActive("/panel")}
                  tooltip="Visão Geral"
                  render={<Link href="/panel" />}
                >
                  <LayoutDashboard />
                  <span>Visão Geral</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Entidades</SidebarGroupLabel>
          <SidebarGroupContent>
            {entities.length === 0 ? (
              <p className="px-2 py-1.5 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
                Nenhuma entidade em admin.entity
              </p>
            ) : (
              <SidebarMenu>
                {entities.map((entity) => (
                  <SidebarMenuItem key={entity.id}>
                    <SidebarMenuButton
                      isActive={isRouteActive(entity.path)}
                      tooltip={entity.name}
                      render={<Link href={entity.path} />}
                    >
                      <Cube />
                      <span>{entity.name}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            )}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}
