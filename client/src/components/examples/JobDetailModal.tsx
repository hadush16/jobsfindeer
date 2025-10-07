import { JobDetailModal } from "../job-detail-modal";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function JobDetailModalExample() {
  const [open, setOpen] = useState(true);

  const mockJob = {
    id: "1",
    title: "Software Engineering Intern",
    company: "TechCorp",
    location: "Remote",
    type: "internship" as const,
    status: "active" as const,
    department: "Computer Science",
    deadline: "Dec 31, 2024",
    salary: "$25-30/hr",
    duration: "3 months",
    description: "Join our team to work on cutting-edge web applications. You'll collaborate with experienced engineers and contribute to real projects that impact thousands of users.",
    requirements: [
      "Currently pursuing a degree in Computer Science or related field",
      "Strong knowledge of JavaScript and React",
      "Understanding of RESTful APIs and backend integration",
      "Good problem-solving skills and attention to detail"
    ],
    benefits: [
      "Flexible working hours",
      "Mentorship from senior engineers",
      "Opportunity for full-time conversion",
      "Access to learning resources"
    ]
  };

  return (
    <div className="p-8 bg-background">
      <Button onClick={() => setOpen(true)}>Open Job Details</Button>
      <JobDetailModal open={open} onOpenChange={setOpen} job={mockJob} />
    </div>
  );
}
