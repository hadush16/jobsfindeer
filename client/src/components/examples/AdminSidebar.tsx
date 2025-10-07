import { SidebarProvider } from "@/components/ui/sidebar";
import { AdminSidebar } from "../admin-sidebar";
import { Router } from "wouter";

export default function AdminSidebarExample() {
  const style = {
    "--sidebar-width": "16rem",
  } as React.CSSProperties;

  return (
    <Router>
      <SidebarProvider style={style}>
        <div className="flex h-screen w-full bg-background">
          <AdminSidebar />
          <main className="flex-1 p-8">
            <h1 className="text-2xl font-bold">Admin Content Area</h1>
          </main>
        </div>
      </SidebarProvider>
    </Router>
  );
}
