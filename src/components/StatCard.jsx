import { memo } from "react";
import { Card } from "./Card";

export const StatCard = memo(function StatCard({
  title,
  value,
  icon,
  trend,
  trendUp,
}) {
  return (
    <Card className="flex items-start justify-between">
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{title}</p>
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">
          ${value.toLocaleString()}
        </h3>
        {trend && (
          <p
            className={`text-sm mt-2 ${trendUp ? "text-green-600" : "text-red-600"}`}
          >
            {trendUp ? "↑" : "↓"} {trend}
          </p>
        )}
      </div>
      <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
        {icon}
      </div>
    </Card>
  );
});
