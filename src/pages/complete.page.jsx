import { useSearchParams, useNavigate } from "react-router-dom";
import { useGetCheckoutSessionStatusQuery } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  CheckCircle, 
  Loader2, 
  XCircle, 
  Calendar,
  Users,
  DoorOpen,
  MapPin,
  Mail,
  Download,
  Home,
  Printer,
  Sparkles,
  Shield,
  Clock,
  AlertCircle
} from "lucide-react";

const CompletePage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const sessionId = searchParams.get("session_id");

  const { data, isLoading, isError } = useGetCheckoutSessionStatusQuery(sessionId, {
    skip: !sessionId,
  });

  // Loading Skeleton
  const LoadingSkeleton = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <Card className="max-w-3xl w-full">
        <CardContent className="p-8 space-y-6">
          <div className="text-center space-y-4">
            <Skeleton className="h-16 w-16 rounded-full mx-auto" />
            <Skeleton className="h-8 w-3/4 mx-auto" />
            <Skeleton className="h-4 w-1/2 mx-auto" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-20 w-full" />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  if (!sessionId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Invalid Session</h2>
            <p className="text-gray-600 mb-6">No payment session found. Please try again.</p>
            <Button onClick={() => navigate("/")} className="w-full">
              <Home className="w-4 h-4 mr-2" />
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

  if (isError || !data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <XCircle className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Payment Verification Failed</h2>
            <p className="text-gray-600 mb-6">
              We couldn't verify your payment status. Please contact support if you were charged.
            </p>
            <Button onClick={() => navigate("/")} className="w-full">
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { booking, hotel, status, customer_email, paymentStatus } = data;

  if (status === "complete" && paymentStatus === "PAID") {
    const checkInDate = new Date(booking.checkIn);
    const checkOutDate = new Date(booking.checkOut);
    const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Success Animation Header */}
          <div className="text-center mb-8">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-green-400 rounded-full blur-2xl opacity-20 animate-pulse"></div>
              <div className="relative w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg animate-bounce">
                <CheckCircle className="w-14 h-14 text-white" strokeWidth={2.5} />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-3">
              Booking Confirmed!
            </h1>
            <p className="text-gray-600 text-lg">
              Your reservation is all set. Get ready for an amazing stay!
            </p>
          </div>

          {/* Email Confirmation Banner */}
          <Card className="mb-6 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-center text-sm md:text-base">
                <Mail className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                <p className="text-gray-700">
                  Confirmation email sent to{" "}
                  <span className="font-semibold text-green-700">{customer_email}</span>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Main Content Card */}
          <Card className="shadow-xl border-0 overflow-hidden">
            <CardContent className="p-0">
              {/* Hotel Header with Image */}
              <div className="relative h-48 bg-gradient-to-r from-blue-600 to-purple-600">
                {hotel?.image ? (
                  <img 
                    src={hotel.image} 
                    alt={hotel.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <DoorOpen className="w-16 h-16 text-white/50" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold mb-2">{hotel?.name}</h2>
                      {hotel?.location && (
                        <div className="flex items-center text-white/90">
                          <MapPin className="w-4 h-4 mr-1" />
                          <span className="text-sm">{hotel.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Booking Details */}
              <div className="p-6 md:p-8">
                <div className="flex items-center mb-6">
                  <Sparkles className="w-5 h-5 text-purple-600 mr-2" />
                  <h3 className="text-xl font-semibold">Your Booking Details</h3>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  {/* Check-in */}
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 border border-blue-200">
                    <div className="flex items-center text-blue-700 mb-3">
                      <Calendar className="w-5 h-5 mr-2" />
                      <span className="text-sm font-semibold uppercase tracking-wide">Check-in</span>
                    </div>
                    <p className="text-xl font-bold text-gray-900 mb-1">
                      {checkInDate.toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                    <p className="text-sm text-gray-600">After 2:00 PM</p>
                  </div>

                  {/* Check-out */}
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-5 border border-purple-200">
                    <div className="flex items-center text-purple-700 mb-3">
                      <Calendar className="w-5 h-5 mr-2" />
                      <span className="text-sm font-semibold uppercase tracking-wide">Check-out</span>
                    </div>
                    <p className="text-xl font-bold text-gray-900 mb-1">
                      {checkOutDate.toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                    <p className="text-sm text-gray-600">Before 11:00 AM</p>
                  </div>

                  {/* Guests */}
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-5 border border-green-200">
                    <div className="flex items-center text-green-700 mb-3">
                      <Users className="w-5 h-5 mr-2" />
                      <span className="text-sm font-semibold uppercase tracking-wide">Guests</span>
                    </div>
                    <p className="text-xl font-bold text-gray-900 mb-1">
                      {booking.guest} Guest{booking.guest > 1 ? "s" : ""}
                    </p>
                    <p className="text-sm text-gray-600">{nights} Night{nights > 1 ? "s" : ""}</p>
                  </div>

                  {/* Room */}
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-5 border border-orange-200">
                    <div className="flex items-center text-orange-700 mb-3">
                      <DoorOpen className="w-5 h-5 mr-2" />
                      <span className="text-sm font-semibold uppercase tracking-wide">Room</span>
                    </div>
                    <p className="text-xl font-bold text-gray-900 mb-1">
                      Room {booking.roomNumber}
                    </p>
                    <p className="text-sm text-gray-600">{booking.roomType || "Standard Room"}</p>
                  </div>
                </div>

                {/* Booking ID */}
                <div className="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-200">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Booking Reference</p>
                      <p className="font-mono text-sm font-semibold text-gray-900">
                        {booking._id}
                      </p>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        navigator.clipboard.writeText(booking._id);
                      }}
                    >
                      Copy ID
                    </Button>
                  </div>
                </div>

                {/* Payment Summary */}
                <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl p-6 border-2 border-green-300 mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <Shield className="w-6 h-6 text-green-700 mr-2" />
                      <span className="text-lg font-semibold text-gray-900">Payment Complete</span>
                    </div>
                    <div className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase">
                      Paid
                    </div>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Total Amount Paid</p>
                      <p className="text-3xl font-bold text-green-700">
                        ${booking.totalAmount}
                      </p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <Button 
                    onClick={() => navigate("/")} 
                    size="lg"
                    className="w-full"
                  >
                    <Home className="w-4 h-4 mr-2" />
                    Back to Home
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    onClick={() => window.print()} 
                    className="w-full"
                  >
                    <Printer className="w-4 h-4 mr-2" />
                    Print Confirmation
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Info Cards */}
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-4">
                <div className="flex items-start">
                  <Clock className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">What's Next?</p>
                    <p className="text-sm text-gray-600">
                      Check your email for detailed instructions and directions to the hotel.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-200 bg-purple-50">
              <CardContent className="p-4">
                <div className="flex items-start">
                  <Shield className="w-5 h-5 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Need Help?</p>
                    <p className="text-sm text-gray-600">
                      Contact our 24/7 support team if you have any questions about your booking.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Payment Pending State
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <CardContent className="p-8 text-center">
          <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
            <Clock className="w-10 h-10 text-yellow-600" />
          </div>
          <h2 className="text-2xl font-bold mb-3">Payment Pending</h2>
          <p className="text-gray-600 mb-6">
            Your payment is still being processed. Please check back in a few minutes.
          </p>
          <Button onClick={() => navigate("/")} className="w-full">
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default CompletePage;