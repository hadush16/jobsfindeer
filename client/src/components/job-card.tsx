import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./status-badge";
import { MapPin, Calendar, Building2, Bookmark, BookmarkCheck } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";

interface JobCardProps {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  type: "internship" | "scholarship" | "local";
  status: "active" | "pending" | "expired";
  department: string;
  deadline: string;
  description: string;
  isSaved?: boolean;
  onSave?: (id: string) => void;
  onViewDetails?: (id: string) => void;
}

export function JobCard({
  id,
  title,
  company,
  companyLogo,
  location,
  type,
  status,
  department,
  deadline,
  description,
  isSaved = false,
  onSave,
  onViewDetails,
}: JobCardProps) {
  const [saved, setSaved] = useState(isSaved);

  const handleSave = () => {
    setSaved(!saved);
    onSave?.(id);
    console.log(`Job ${id} ${saved ? 'unsaved' : 'saved'}`);
  };

  return (
    <Card className="hover-elevate transition-shadow" data-testid={`card-job-${id}`}>
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 pb-4">
        <div className="flex gap-3 flex-1 min-w-0">
          <Avatar className="h-12 w-12 flex-shrink-0">
            <AvatarImage src={companyLogo} alt={company} />
            <AvatarFallback>{company.substring(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg leading-tight mb-1 truncate" data-testid={`text-job-title-${id}`}>
              {title}
            </h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Building2 className="h-3 w-3" />
              <span className="truncate">{company}</span>
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleSave}
          data-testid={`button-save-${id}`}
          className="flex-shrink-0"
        >
          {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <StatusBadge type={type} />
          <StatusBadge status={status} />
          <Badge variant="outline" data-testid={`badge-department-${id}`}>{department}</Badge>
        </div>
        
        <p className="text-sm text-foreground line-clamp-2">{description}</p>
        
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>Deadline: {deadline}</span>
          </div>
        </div>
        
        <Button 
          className="w-full" 
          onClick={() => {
            onViewDetails?.(id);
            console.log(`View details for job ${id}`);
          }}
          data-testid={`button-view-details-${id}`}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}

function Badge({ children, variant = "default", className = "", ...props }: any) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variant === "outline" ? "border bg-background" : "bg-secondary"} ${className}`} {...props}>
      {children}
    </span>
  );
}
