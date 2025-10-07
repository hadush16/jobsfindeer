import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./status-badge";
import { Badge } from "@/components/ui/badge";
import { Building2, MapPin, Calendar, DollarSign, Clock } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

interface JobDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  job?: {
    id: string;
    title: string;
    company: string;
    companyLogo?: string;
    location: string;
    type: "internship" | "scholarship" | "local";
    status: "active" | "pending" | "expired";
    department: string;
    deadline: string;
    salary?: string;
    duration?: string;
    description: string;
    requirements: string[];
    benefits: string[];
  };
  onApply?: (id: string) => void;
}

export function JobDetailModal({ open, onOpenChange, job, onApply }: JobDetailModalProps) {
  if (!job) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" data-testid="modal-job-detail">
        <DialogHeader>
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={job.companyLogo} alt={job.company} />
              <AvatarFallback>{job.company.substring(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <DialogTitle className="text-2xl mb-2" data-testid="text-job-detail-title">{job.title}</DialogTitle>
              <DialogDescription className="flex items-center gap-2 text-base">
                <Building2 className="h-4 w-4" />
                {job.company}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <StatusBadge type={job.type} />
            <StatusBadge status={job.status} />
            <Badge variant="outline">{job.department}</Badge>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>{job.deadline}</span>
            </div>
            {job.salary && (
              <div className="flex items-center gap-2 text-sm">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <span>{job.salary}</span>
              </div>
            )}
            {job.duration && (
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{job.duration}</span>
              </div>
            )}
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold text-lg mb-3">Job Description</h3>
            <p className="text-foreground leading-relaxed">{job.description}</p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-3">Requirements</h3>
            <ul className="space-y-2">
              {job.requirements.map((req, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span className="text-foreground">{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {job.benefits.length > 0 && (
            <div>
              <h3 className="font-semibold text-lg mb-3">Benefits</h3>
              <ul className="space-y-2">
                {job.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button 
              className="flex-1" 
              onClick={() => {
                onApply?.(job.id);
                console.log(`Apply to job ${job.id}`);
              }}
              data-testid="button-apply-job"
            >
              Apply Now
            </Button>
            <Button variant="outline" onClick={() => onOpenChange(false)} data-testid="button-close-modal">
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
