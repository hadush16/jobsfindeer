import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type JobType = "internship" | "scholarship" | "local";
type JobStatus = "active" | "pending" | "expired";

interface StatusBadgeProps {
  type?: JobType;
  status?: JobStatus;
  className?: string;
}

export function StatusBadge({ type, status, className }: StatusBadgeProps) {
  if (type) {
    const typeConfig = {
      internship: { bg: "bg-status-internship", fg: "text-status-internship-foreground", label: "Internship" },
      scholarship: { bg: "bg-status-scholarship", fg: "text-status-scholarship-foreground", label: "Scholarship" },
      local: { bg: "bg-status-local", fg: "text-status-local-foreground", label: "Local Job" },
    };

    const config = typeConfig[type];
    return (
      <Badge className={cn(config.bg, config.fg, "border-0", className)} data-testid={`badge-type-${type}`}>
        {config.label}
      </Badge>
    );
  }

  if (status) {
    const statusConfig = {
      active: { bg: "bg-status-active", fg: "text-status-active-foreground", label: "Active" },
      pending: { bg: "bg-status-pending", fg: "text-status-pending-foreground", label: "Pending" },
      expired: { bg: "bg-status-expired", fg: "text-status-expired-foreground", label: "Expired" },
    };

    const config = statusConfig[status];
    return (
      <Badge className={cn(config.bg, config.fg, "border-0", className)} data-testid={`badge-status-${status}`}>
        {config.label}
      </Badge>
    );
  }

  return null;
}
