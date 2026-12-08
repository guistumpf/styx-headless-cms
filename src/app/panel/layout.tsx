import AppSidebar from "@/components/estyx/AppSidebar";
import Topbar from "@/components/estyx/Topbar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getEntities } from "@/engine/entities";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const entities = await getEntities();

  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar entities={entities} />
        <SidebarInset>
          <Topbar entities={entities} />
          <div className="flex-1 p-4 md:p-6">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
