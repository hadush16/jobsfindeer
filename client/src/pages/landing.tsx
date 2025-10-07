import { HeroSection } from "@/components/hero-section";
import { JobCard } from "@/components/job-card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Briefcase, Users, TrendingUp, Award } from "lucide-react";

//todo: remove mock functionality
const mockFeaturedJobs = [
  {
    id: "1",
    title: "Software Engineering Intern",
    company: "TechCorp",
    location: "Remote",
    type: "internship" as const,
    status: "active" as const,
    department: "Computer Science",
    deadline: "Dec 31, 2024",
    description: "Join our team to work on cutting-edge web applications. You'll collaborate with experienced engineers."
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
    description: "Full tuition scholarship for outstanding engineering students with demonstrated academic excellence."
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
    description: "Help local businesses grow their online presence through social media and content marketing."
  },
];

const stats = [
  { icon: Briefcase, value: "1,234", label: "Active Jobs" },
  { icon: Users, value: "5,678", label: "Students Helped" },
  { icon: TrendingUp, value: "89%", label: "Success Rate" },
  { icon: Award, value: "450", label: "Scholarships" },
];

const departments = [
  { name: "Computer Science", count: 234 },
  { name: "Business", count: 189 },
  { name: "Engineering", count: 156 },
  { name: "Arts", count: 98 },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />

      <section className="py-16 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                <div className="text-3xl font-bold mb-1" data-testid={`text-stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Opportunities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover the latest internships, scholarships, and local jobs tailored to your interests
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {mockFeaturedJobs.map((job) => (
              <JobCard key={job.id} {...job} />
            ))}
          </div>
          <div className="text-center">
            <Link href="/browse">
              <Button size="lg" data-testid="button-browse-all">
                Browse All Opportunities
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Browse by Department</h2>
            <p className="text-muted-foreground">Find opportunities in your field of study</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {departments.map((dept) => (
              <button
                key={dept.name}
                className="p-6 bg-card rounded-lg border hover-elevate active-elevate-2 transition-all text-left"
                data-testid={`button-dept-${dept.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <h3 className="font-semibold mb-2">{dept.name}</h3>
                <p className="text-sm text-muted-foreground">{dept.count} opportunities</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container px-4 mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of students and jobseekers finding their perfect opportunity
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/auth">
              <Button size="lg" data-testid="button-cta-register">
                Create Account
              </Button>
            </Link>
            <Link href="/browse">
              <Button size="lg" variant="outline" data-testid="button-cta-browse">
                Browse Jobs
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
