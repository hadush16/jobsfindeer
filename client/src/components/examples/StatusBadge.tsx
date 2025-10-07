import { StatusBadge } from "../status-badge";

export default function StatusBadgeExample() {
  return (
    <div className="p-8 space-y-4 bg-background">
      <div className="flex flex-wrap gap-2">
        <StatusBadge type="internship" />
        <StatusBadge type="scholarship" />
        <StatusBadge type="local" />
      </div>
      <div className="flex flex-wrap gap-2">
        <StatusBadge status="active" />
        <StatusBadge status="pending" />
        <StatusBadge status="expired" />
      </div>
    </div>
  );
}
