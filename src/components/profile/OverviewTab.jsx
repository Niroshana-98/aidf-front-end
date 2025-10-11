import { Calendar, MapPin } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function OverviewTab({ userName, upcomingBookings, stats }) {
  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>Welcome back, {userName}!</CardTitle>
          <CardDescription>Here's what's happening with your bookings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {upcomingBookings.slice(0, 4).map((booking, ) => (
              <div key={booking._id} className="rounded-lg border bg-card p-4 hover:shadow-md transition-shadow">
                <div className="flex gap-3">
                  <img src={booking.image} alt={booking.hotelName} className="h-16 w-16 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm truncate">{booking.hotelName}</h4>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin className="h-3 w-3" />
                      {booking.location}
                    </p>
                    <div className="flex items-center gap-3 mt-2 text-xs">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(booking.checkIn).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </span>
                      <Badge variant="secondary" className="text-xs">{booking.nights} nights</Badge>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="shadow-lg border-0">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Booking Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{stats.totalBookings}</div>
            <p className="text-xs text-muted-foreground mt-1">Total Reservations</p>
          </CardContent>
        </Card>
        <Card className="shadow-lg border-0">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Total Spent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">${stats.totalSpent.toFixed(0)}</div>
            <p className="text-xs text-muted-foreground mt-1">All time expenses</p>
          </CardContent>
        </Card>
        <Card className="shadow-lg border-0">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">{stats.pendingPayments}</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting payment</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}