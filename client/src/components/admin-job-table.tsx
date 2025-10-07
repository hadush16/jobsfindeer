import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./status-badge";
import { MoreHorizontal, Pencil, Trash2, Eye } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Job {
  id: string;
  title: string;
  company: string;
  type: "internship" | "scholarship" | "local";
  status: "active" | "pending" | "expired";
  department: string;
  applications: number;
  deadline: string;
}

interface AdminJobTableProps {
  jobs: Job[];
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onView?: (id: string) => void;
}

export function AdminJobTable({ jobs, onEdit, onDelete, onView }: AdminJobTableProps) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Job Title</TableHead>
            <TableHead>Company</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Department</TableHead>
            <TableHead className="text-right">Applications</TableHead>
            <TableHead>Deadline</TableHead>
            <TableHead className="w-[70px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {jobs.map((job) => (
            <TableRow key={job.id} data-testid={`row-job-${job.id}`}>
              <TableCell className="font-medium" data-testid={`text-job-title-${job.id}`}>{job.title}</TableCell>
              <TableCell>{job.company}</TableCell>
              <TableCell>
                <StatusBadge type={job.type} />
              </TableCell>
              <TableCell>
                <StatusBadge status={job.status} />
              </TableCell>
              <TableCell>{job.department}</TableCell>
              <TableCell className="text-right" data-testid={`text-applications-${job.id}`}>{job.applications}</TableCell>
              <TableCell>{job.deadline}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" data-testid={`button-actions-${job.id}`}>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => {
                      onView?.(job.id);
                      console.log(`View job ${job.id}`);
                    }} data-testid={`menu-view-${job.id}`}>
                      <Eye className="mr-2 h-4 w-4" />
                      View
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => {
                      onEdit?.(job.id);
                      console.log(`Edit job ${job.id}`);
                    }} data-testid={`menu-edit-${job.id}`}>
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => {
                        onDelete?.(job.id);
                        console.log(`Delete job ${job.id}`);
                      }}
                      className="text-destructive"
                      data-testid={`menu-delete-${job.id}`}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
