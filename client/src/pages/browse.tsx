import { useState } from "react";
import { UserHeader } from "@/components/user-header";
import { JobCard } from "@/components/job-card";
import { JobFilters } from "@/components/job-filters";
import { JobDetailModal } from "@/components/job-detail-modal";
import { ThemeProvider } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";

//todo: remove mock functionality
const mockJobs = [
  {
    id: "1",
    title: "Software Engineering Intern",
    company: "TechCorp",
    companyLogo: "",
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
      "Understanding of RESTful APIs",
      "Good problem-solving skills"
    ],
    benefits: [
      "Flexible working hours",
      "Mentorship from senior engineers",
      "Opportunity for full-time conversion"
    ]
  },
  {
    id: "2",
    title: "Merit-Based Scholarship",
    company: "University Foundation",
    location: "Online",
    type: "scholarship" as const,
    status: "active" as const,
    department: "Engineering",
    deadline: "Jan 15, 2025",
    salary: "$5,000",
    description: "Full tuition scholarship for outstanding engineering students with demonstrated academic excellence and financial need.",
    requirements: [
      "GPA of 3.5 or higher",
      "Enrolled in an Engineering program",
      "Financial need demonstrated",
      "Essay submission required"
    ],
    benefits: []
  },
  {
    id: "3",
    title: "Marketing Assistant",
    company: "Local Business Co",
    location: "New York, NY",
    type: "local" as const,
    status: "active" as const,
    department: "Business",
    deadline: "Dec 20, 2024",
    salary: "$18/hr",
    duration: "Part-time",
    description: "Help local businesses grow their online presence through social media and content marketing initiatives.",
    requirements: [
      "Experience with social media platforms",
      "Strong writing skills",
      "Creative mindset",
      "Available 15-20 hours per week"
    ],
    benefits: [
      "Flexible schedule",
      "Hands-on marketing experience",
      "Professional development"
    ]
  },
  {
    id: "4",
    title: "Data Science Intern",
    company: "Analytics Pro",
    location: "San Francisco, CA",
    type: "internship" as const,
    status: "active" as const,
    department: "Computer Science",
    deadline: "Jan 5, 2025",
    salary: "$28/hr",
    duration: "6 months",
    description: "Work with our data science team to analyze large datasets and build predictive models for business insights.",
    requirements: [
      "Knowledge of Python and data analysis libraries",
      "Understanding of statistics and machine learning",
      "Strong analytical skills",
      "Team player with good communication"
    ],
    benefits: [
      "Work with cutting-edge tools",
      "Mentorship program",
      "Remote work options"
    ]
  },
];

export default function Browse() {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleViewDetails = (id: string) => {
    const job = mockJobs.find(j => j.id === id);
    setSelectedJob(job);
    setModalOpen(true);
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <UserHeader user={{ name: "John Doe" }} />
        
        <div className="container px-4 py-8 mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Browse Opportunities</h1>
              <p className="text-muted-foreground">Showing {mockJobs.length} opportunities</p>
            </div>
            <Button 
              variant="outline" 
              className="md:hidden"
              onClick={() => setShowFilters(!showFilters)}
              data-testid="button-toggle-filters"
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            <aside className={`w-full md:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden md:block'}`}>
              <JobFilters />
            </aside>

            <div className="flex-1">
              <div className="grid md:grid-cols-2 gap-6">
                {mockJobs.map((job) => (
                  <JobCard 
                    key={job.id} 
                    {...job} 
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <JobDetailModal 
          open={modalOpen} 
          onOpenChange={setModalOpen} 
          job={selectedJob}
        />
      </div>
    </ThemeProvider>
  );
}
