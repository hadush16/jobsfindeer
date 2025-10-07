import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { AdminSidebar } from "@/components/admin-sidebar";
import { AdminDashboard } from "@/components/admin-dashboard";
import { CreateJobForm } from "@/components/create-job-form";
import { AdminJobTable } from "@/components/admin-job-table";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Switch, Route, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

//todo: remove mock functionality
const mockAllJobs = [
  {
    id: "1",
    title: "Software Engineering Intern",
    company: "TechCorp",
    type: "internship" as const,
    status: "active" as const,
    department: "Computer Science",
    applications: 45,
    deadline: "Dec 31, 2024",
  },
  {
    id: "2",
    title: "Merit Scholarship",
    company: "University Foundation",
    type: "scholarship" as const,
    status: "pending" as const,
    department: "Engineering",
    applications: 128,
    deadline: "Jan 15, 2025",
  },
  {
    id: "3",
    title: "Marketing Assistant",
    company: "Local Business Co",
    type: "local" as const,
    status: "active" as const,
    department: "Business",
    applications: 23,
    deadline: "Dec 20, 2024",
  },
  {
    id: "4",
    title: "Data Science Intern",
    company: "Analytics Pro",
    type: "internship" as const,
    status: "expired" as const,
    department: "Computer Science",
    applications: 67,
    deadline: "Nov 30, 2024",
  },
];

function AdminContent() {
  const [location, setLocation] = useLocation();

  return (
    <div className="space-y-6">
      <Switch>
        <Route path="/admin" component={AdminDashboard} />
        
        <Route path="/admin/jobs">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Manage Jobs</h2>
                <p className="text-muted-foreground">View and manage all job postings</p>
              </div>
              <Button onClick={() => setLocation("/admin/jobs/new")} data-testid="button-create-job">
                <Plus className="h-4 w-4 mr-2" />
                Create Job
              </Button>
            </div>
            <AdminJobTable jobs={mockAllJobs} />
          </div>
        </Route>
        
        <Route path="/admin/jobs/new">
          <CreateJobForm />
        </Route>
        
        <Route path="/admin/applications">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-4">Applications</h2>
            <p className="text-muted-foreground">View and manage all applications</p>
          </div>
        </Route>
        
        <Route path="/admin/users">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-4">Users</h2>
            <p className="text-muted-foreground">Manage user accounts</p>
          </div>
        </Route>
        
        <Route path="/admin/settings">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-4">Settings</h2>
            <p className="text-muted-foreground">Configure admin settings</p>
          </div>
        </Route>
      </Switch>
    </div>
  );
}

export default function Admin() {
  const style = {
    "--sidebar-width": "16rem",
  } as React.CSSProperties;

  return (
    <ThemeProvider>
      <SidebarProvider style={style}>
        <div className="flex h-screen w-full bg-background">
          <AdminSidebar />
          <div className="flex flex-col flex-1 overflow-hidden">
            <header className="flex items-center justify-between gap-4 border-b px-6 py-3">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <ThemeToggle />
            </header>
            <main className="flex-1 overflow-auto p-8">
              <AdminContent />
            </main>
          </div>
        </div>
      </SidebarProvider>
    </ThemeProvider>
  );
}
