import { Calendar, MapPin, Hotel, Clock, User, Mail, Phone } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"

export function BookingCard({ booking }) {
  const navigate = useNavigate()

  const handleViewDetails = () => {
    navigate(`/booking/complete?session_id=${booking.stripeSessionId}`)
  }

  const handlePayNow = () => {
    navigate(`/booking/payment?bookingId=${booking._id}`)
  }

  const getStatusBadge = () => {
    if (booking.paymentStatus === "PAID") {
      return <Badge className="bg-green-600 text-white">PAID</Badge>
    }
    return <Badge className="bg-orange-500 text-white">PENDING</Badge>
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { 
      month: "short", 
      day: "numeric",
      year: "numeric"
    })
  }

  return (
    <div className="rounded-lg border overflow-hidden hover:shadow-lg transition-shadow">
      <div className="flex flex-col sm:flex-row">
        <div className="relative h-48 sm:h-auto sm:w-48">
          <img 
            src={booking.image} 
            alt={booking.hotelName} 
            className="h-full w-full object-cover" 
          />
          {booking.status === "active" && (
            <div className="absolute top-2 left-2">
              <Badge className="bg-blue-600 text-white">Active</Badge>
            </div>
          )}
        </div>
        <div className="flex-1 p-4">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold truncate">{booking.hotelName}</h3>
              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                <MapPin className="h-3 w-3" />
                {booking.location}
              </p>
            </div>
            {getStatusBadge()}
          </div>
          
          {/* Customer Info for PAID bookings */}
          {booking.paymentStatus === "PAID" && (booking.customerName || booking.customerEmail || booking.customerPhone) && (
            <div className="bg-blue-50 rounded-lg p-3 mb-3 border border-blue-200">
              <div className="space-y-1">
                {booking.customerName && (
                  <p className="text-xs text-gray-700 flex items-center gap-1">
                    <User className="h-3 w-3" />
                    <span className="font-medium">Guest:</span> {booking.customerName}
                  </p>
                )}
                {booking.customerEmail && (
                  <p className="text-xs text-gray-700 flex items-center gap-1">
                    <Mail className="h-3 w-3" />
                    <span className="font-medium">Email:</span> {booking.customerEmail}
                  </p>
                )}
                {booking.customerPhone && (
                  <p className="text-xs text-gray-700 flex items-center gap-1">
                    <Phone className="h-3 w-3" />
                    <span className="font-medium">Phone:</span> {booking.customerPhone}
                  </p>
                )}
              </div>
            </div>
          )}
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="font-medium text-xs">Check-in</p>
                <p className="text-muted-foreground text-xs">
                  {formatDate(booking.checkIn)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="font-medium text-xs">Check-out</p>
                <p className="text-muted-foreground text-xs">
                  {formatDate(booking.checkOut)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Hotel className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="font-medium text-xs">Room</p>
                <p className="text-muted-foreground text-xs">#{booking.roomNumber}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="font-medium text-xs">Duration</p>
                <p className="text-muted-foreground text-xs">{booking.nights} {booking.nights === 1 ? 'night' : 'nights'}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 border-t">
            <div className="flex items-baseline gap-2">
              <span className="text-sm text-muted-foreground">Total:</span>
              <span className="text-2xl font-bold text-blue-600">
                ${booking.totalAmount ? booking.totalAmount.toFixed(2) : '0.00'}
              </span>
            </div>
            <div className="flex gap-2">
              {booking.paymentStatus === "PAID" && booking.stripeSessionId && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleViewDetails}
                >
                  View Details
                </Button>
              )}
              {booking.paymentStatus === "PENDING" && (
                <Button 
                  size="sm" 
                  className="bg-blue-600"
                  onClick={handlePayNow}
                >
                  Pay Now
                </Button>
              )}
              {booking.status === "upcoming" && booking.paymentStatus === "PAID" && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigate(`/hotels/${booking.hotelId._id}`)}
                >
                  View Hotel
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}