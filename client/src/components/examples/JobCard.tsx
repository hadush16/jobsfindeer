import { JobCard } from "../job-card";

export default function JobCardExample() {
  return (
    <div className="p-8 bg-background max-w-md">
      <JobCard
        id="1"
        title="Software Engineering Intern"
        company="TechCorp"
        location="Remote"
        type="internship"
        status="active"
        department="Computer Science"
        deadline="Dec 31, 2024"
        description="Join our team to work on cutting-edge web applications. You'll collaborate with experienced engineers and contribute to real projects."
        isSaved={false}
      />
    </div>
  );
}
