import { Link } from "react-router";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DashboardHeader() {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Manage your hotels and bookings
        </p>
      </div>
      <Button asChild className="bg-black hover:bg-gray-800">
        <Link to="/admin/create-hotel">
          <Plus className="mr-2 h-4 w-4" />
          Add New Hotel
        </Link>
      </Button>
    </div>
  );
}