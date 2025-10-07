import { StatsCard } from "./stats-card";
import { Briefcase, FileText, CheckCircle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminJobTable } from "./admin-job-table";

//todo: remove mock functionality
const mockStats = [
  { title: "Total Jobs", value: "1,234", icon: Briefcase, trend: { value: 12.5, isPositive: true }, description: "from last month" },
  { title: "Active Jobs", value: "856", icon: CheckCircle, trend: { value: 8.2, isPositive: true }, description: "currently active" },
  { title: "Total Applications", value: "3,456", icon: FileText, trend: { value: 23.1, isPositive: true }, description: "this month" },
  { title: "Pending Approval", value: "42", icon: Clock, trend: { value: -5.4, isPositive: false }, description: "awaiting review" },
];

const mockRecentJobs = [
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
];

export function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">Overview of your job postings and applications</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {mockStats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
          <CardTitle>Recent Job Postings</CardTitle>
        </CardHeader>
        <CardContent>
          <AdminJobTable jobs={mockRecentJobs} />
        </CardContent>
      </Card>
    </div>
  );
}
