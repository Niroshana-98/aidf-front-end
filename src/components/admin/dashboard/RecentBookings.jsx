import { Calendar } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BookingCard } from "./BookingCard";

export function RecentBookings({ bookings, getStatusBadge }) {
  return (
    <Card className="lg:col-span-2 border-none shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Recent Bookings
        </CardTitle>
        <CardDescription>
          Latest booking requests and confirmations
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {bookings.map((booking) => (
            <BookingCard 
              key={booking.id} 
              booking={booking} 
              getStatusBadge={getStatusBadge}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
