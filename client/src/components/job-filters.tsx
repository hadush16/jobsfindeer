import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

interface JobFiltersProps {
  onFilterChange?: (filters: any) => void;
}

const jobTypes = [
  { id: "internship", label: "Internships" },
  { id: "scholarship", label: "Scholarships" },
  { id: "local", label: "Local Jobs" },
];

const departments = [
  { id: "cs", label: "Computer Science" },
  { id: "business", label: "Business" },
  { id: "engineering", label: "Engineering" },
  { id: "arts", label: "Arts" },
  { id: "other", label: "Other" },
];

const statuses = [
  { id: "active", label: "Active" },
  { id: "pending", label: "Pending" },
  { id: "expired", label: "Expired" },
];

export function JobFilters({ onFilterChange }: JobFiltersProps) {
  const handleReset = () => {
    console.log("Reset filters");
    onFilterChange?.({});
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
        <CardTitle className="text-lg">Filters</CardTitle>
        <Button variant="ghost" size="sm" onClick={handleReset} data-testid="button-reset-filters">
          Reset
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <h4 className="font-medium text-sm">Job Type</h4>
          <div className="space-y-2">
            {jobTypes.map((type) => (
              <div key={type.id} className="flex items-center space-x-2">
                <Checkbox 
                  id={`type-${type.id}`} 
                  onCheckedChange={(checked) => {
                    console.log(`Filter: ${type.id} = ${checked}`);
                    onFilterChange?.({ type: type.id, checked });
                  }}
                  data-testid={`checkbox-type-${type.id}`}
                />
                <Label htmlFor={`type-${type.id}`} className="text-sm font-normal cursor-pointer">
                  {type.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div className="space-y-3">
          <h4 className="font-medium text-sm">Department</h4>
          <div className="space-y-2">
            {departments.map((dept) => (
              <div key={dept.id} className="flex items-center space-x-2">
                <Checkbox 
                  id={`dept-${dept.id}`}
                  onCheckedChange={(checked) => {
                    console.log(`Filter: ${dept.id} = ${checked}`);
                    onFilterChange?.({ department: dept.id, checked });
                  }}
                  data-testid={`checkbox-dept-${dept.id}`}
                />
                <Label htmlFor={`dept-${dept.id}`} className="text-sm font-normal cursor-pointer">
                  {dept.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div className="space-y-3">
          <h4 className="font-medium text-sm">Status</h4>
          <div className="space-y-2">
            {statuses.map((status) => (
              <div key={status.id} className="flex items-center space-x-2">
                <Checkbox 
                  id={`status-${status.id}`}
                  onCheckedChange={(checked) => {
                    console.log(`Filter: ${status.id} = ${checked}`);
                    onFilterChange?.({ status: status.id, checked });
                  }}
                  data-testid={`checkbox-status-${status.id}`}
                />
                <Label htmlFor={`status-${status.id}`} className="text-sm font-normal cursor-pointer">
                  {status.label}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
