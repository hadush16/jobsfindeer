import { StatsCard } from "../stats-card";
import { Briefcase } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="p-8 bg-background max-w-sm">
      <StatsCard
        title="Total Jobs"
        value="1,234"
        description="from last month"
        icon={Briefcase}
        trend={{ value: 12.5, isPositive: true }}
      />
    </div>
  );
}
