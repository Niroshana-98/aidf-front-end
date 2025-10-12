import { Link } from "react-router";
import { Building2, Calendar, BedDouble, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function QuickActions() {
  return (
    <Card className="border-none shadow-lg">
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Commonly used actions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button asChild variant="outline" className="w-full justify-start">
          <Link to="/admin/create-hotel">
            <Building2 className="mr-2 h-4 w-4" />
            Add New Hotel
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
