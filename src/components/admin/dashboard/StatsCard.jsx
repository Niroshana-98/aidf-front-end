import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";

export function StatCard({ stat }) {
  const Icon = stat.icon;
  
  return (
    <Card className="border-none shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">
              {stat.title}
            </p>
            <h3 className="text-2xl font-bold mt-2 text-gray-900">
              {stat.value}
            </h3>
          </div>
          <div className={`${stat.bgColor} p-3 rounded-full`}>
            <Icon className={`h-6 w-6 ${stat.color}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}