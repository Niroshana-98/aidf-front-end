import { Users, CheckCircle, XCircle, MoreVertical, Eye, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function BookingCard({ booking, getStatusBadge }) {
  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      <div className="flex-1">
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-full">
            <Users className="h-4 w-4 text-gray-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900">
              {booking.guestName}
            </p>
            <p className="text-sm text-gray-600">
              {booking.hotelName}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-2 ml-11 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <CheckCircle className="h-3 w-3" />
            {booking.checkIn}
          </span>
          <span>→</span>
          <span className="flex items-center gap-1">
            <XCircle className="h-3 w-3" />
            {booking.checkOut}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Badge
          {...getStatusBadge(booking.status)}
          className="capitalize"
        >
          {booking.status}
        </Badge>
        <span className="font-semibold text-gray-900 min-w-[60px] text-right">
          {booking.amount}
        </span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Eye className="mr-2 h-4 w-4" />
              View Details
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Edit className="mr-2 h-4 w-4" />
              Edit Booking
            </DropdownMenuItem>
            <DropdownMenuItem className="text-red-600">
              <Trash2 className="mr-2 h-4 w-4" />
              Cancel Booking
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}