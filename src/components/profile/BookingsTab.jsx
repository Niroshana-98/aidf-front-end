import { Hotel } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookingCard } from "./BookingCard"
import { useNavigate } from "react-router-dom"

export function BookingsTab({ bookings, filter, onFilterChange }) {
  const navigate = useNavigate()

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle>Your Bookings</CardTitle>
            <CardDescription>Manage and view your hotel reservations</CardDescription>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => onFilterChange("all")}
              className={filter === "all" ? "bg-blue-600" : ""}
            >
              All
            </Button>
            <Button
              variant={filter === "upcoming" ? "default" : "outline"}
              size="sm"
              onClick={() => onFilterChange("upcoming")}
              className={filter === "upcoming" ? "bg-blue-600" : ""}
            >
              Upcoming
            </Button>
            <Button
              variant={filter === "completed" ? "default" : "outline"}
              size="sm"
              onClick={() => onFilterChange("completed")}
              className={filter === "completed" ? "bg-blue-600" : ""}
            >
              Completed
            </Button>
            <Button
              variant={filter === "pending" ? "default" : "outline"}
              size="sm"
              onClick={() => onFilterChange("pending")}
              className={filter === "pending" ? "bg-blue-600" : ""}
            >
              Pending
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {bookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Hotel className="h-16 w-16 text-muted-foreground/40" />
            <h3 className="mt-4 text-lg font-semibold">No bookings found</h3>
            <p className="mt-2 text-center text-sm text-muted-foreground max-w-sm">
              {filter === "all"
                ? "You haven't made any bookings yet. Start exploring amazing hotels!"
                : `No ${filter} bookings found. Try a different filter.`}
            </p>
            <Button 
              className="mt-6 bg-blue-600"
              onClick={() => navigate("/")}
            >
              Browse Hotels
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <BookingCard key={booking._id} booking={booking} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}