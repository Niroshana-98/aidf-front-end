import { useSearchParams, useNavigate } from "react-router-dom";
import { useGetBookingByIdQuery } from "@/lib/api";
import CheckoutForm from "@/components/CheckoutForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  ChevronLeft, 
  Calendar, 
  Users, 
  DoorOpen, 
  MapPin,
  Clock,
  Shield,
  CheckCircle2
} from "lucide-react";

const PaymentPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const bookingId = searchParams.get("bookingId");

  const { data: booking, isLoading, isError } = useGetBookingByIdQuery(bookingId, {
    skip: !bookingId,
  });

  // Loading Skeleton 
  const LoadingSkeleton = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Skeleton className="h-10 w-24 mb-8" />
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="p-0">
                <Skeleton className="h-64 w-full rounded-t-lg" />
                <div className="p-6 space-y-4">
                  <Skeleton className="h-8 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <Skeleton className="h-20" />
                    <Skeleton className="h-20" />
                    <Skeleton className="h-20" />
                    <Skeleton className="h-20" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <Skeleton className="h-64 w-full" />
              </CardContent>
            </Card>
          </div>
          
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardContent className="p-6 space-y-4">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-px w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-px w-full" />
                <Skeleton className="h-8 w-full" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );

  if (!bookingId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <DoorOpen className="w-8 h-8 text-orange-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">No Booking Found</h2>
            <p className="text-gray-600 mb-6">Please create a booking first to proceed with payment</p>
            <Button onClick={() => navigate("/")} className="w-full">
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (isError || !booking) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Booking Not Found</h2>
            <p className="text-gray-600 mb-6">Unable to load booking details. Please try again.</p>
            <Button onClick={() => navigate("/")} className="w-full">
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (booking.paymentStatus === "PAID") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Already Paid</h2>
            <p className="text-gray-600 mb-6">This booking has already been paid successfully</p>
            <Button onClick={() => navigate("/")} className="w-full">
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const checkInDate = new Date(booking.checkIn);
  const checkOutDate = new Date(booking.checkOut);
  const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-8 hover:bg-white/80 -ml-2 group"
        >
          <ChevronLeft className="h-5 w-5 mr-1 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back</span>
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hotel Details Card */}
            <Card className="overflow-hidden border-0 shadow-lg">
              <CardContent className="p-0">
                {/* Hotel Image */}
                <div className="relative h-64 bg-gradient-to-r from-blue-500 to-purple-600 overflow-hidden">
                  {booking.hotelId?.image ? (
                    <img 
                      src={booking.hotelId.image} 
                      alt={booking.hotelId.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <DoorOpen className="w-20 h-20 text-white/50" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h1 className="text-3xl font-bold mb-2">{booking.hotelId?.name}</h1>
                    {booking.hotelId?.location && (
                      <div className="flex items-center text-white/90">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span className="text-sm">{booking.hotelId.location}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Booking Details */}
                <div className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Booking Details</h2>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                      <div className="flex items-center text-blue-600 mb-2">
                        <Calendar className="w-5 h-5 mr-2" />
                        <span className="text-sm font-medium">Check-in</span>
                      </div>
                      <p className="font-semibold text-gray-900">
                        {checkInDate.toLocaleDateString('en-US', { 
                          weekday: 'short', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </p>
                      <p className="text-sm text-gray-600">After 2:00 PM</p>
                    </div>

                    <div className="bg-purple-50 rounded-lg p-4 border border-purple-100">
                      <div className="flex items-center text-purple-600 mb-2">
                        <Calendar className="w-5 h-5 mr-2" />
                        <span className="text-sm font-medium">Check-out</span>
                      </div>
                      <p className="font-semibold text-gray-900">
                        {checkOutDate.toLocaleDateString('en-US', { 
                          weekday: 'short', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </p>
                      <p className="text-sm text-gray-600">Before 11:00 AM</p>
                    </div>

                    <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                      <div className="flex items-center text-green-600 mb-2">
                        <Users className="w-5 h-5 mr-2" />
                        <span className="text-sm font-medium">Guests</span>
                      </div>
                      <p className="font-semibold text-gray-900">{booking.guest} Guest{booking.guest > 1 ? 's' : ''}</p>
                      <p className="text-sm text-gray-600">{nights} Night{nights > 1 ? 's' : ''}</p>
                    </div>

                    <div className="bg-orange-50 rounded-lg p-4 border border-orange-100">
                      <div className="flex items-center text-orange-600 mb-2">
                        <DoorOpen className="w-5 h-5 mr-2" />
                        <span className="text-sm font-medium">Room</span>
                      </div>
                      <p className="font-semibold text-gray-900">Room {booking.roomNumber}</p>
                      <p className="text-sm text-gray-600">{booking.hotelId.roomType || 'Standard Room'}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Form Card */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-6">
                  <Shield className="w-6 h-6 text-green-600 mr-2" />
                  <h2 className="text-xl font-semibold">Secure Payment</h2>
                </div>
                <CheckoutForm bookingId={bookingId} />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Price Summary */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-lg sticky top-8">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Price Summary</h3>
                
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Room rate one night</span>
                    <span className="font-medium">${(booking.hotelId.price).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Duration</span>
                    <span className="font-medium">{nights} Days</span>
                  </div>
                </div>

                <div className="border-t pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">Total (USD)</span>
                    <span className="text-2xl font-bold text-blue-600">${booking.totalAmount}</span>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                  <div className="flex items-start">
                    <Shield className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-blue-900 mb-1">Payment Protection</p>
                      <p className="text-xs text-blue-700">Your payment is secured with 256-bit encryption</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;