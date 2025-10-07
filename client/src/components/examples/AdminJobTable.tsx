import { AdminJobTable } from "../admin-job-table";

export default function AdminJobTableExample() {
  const mockJobs = [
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
      status: "expired" as const,
      department: "Business",
      applications: 23,
      deadline: "Nov 30, 2024",
    },
  ];

  return (
    <div className="p-8 bg-background">
      <AdminJobTable jobs={mockJobs} />
    </div>
  );
}
