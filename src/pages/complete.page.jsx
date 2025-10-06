import { useSearchParams, useNavigate } from "react-router-dom";
import { useGetCheckoutSessionStatusQuery } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { CheckCircle, Loader2, XCircle } from "lucide-react";

const CompletePage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const sessionId = searchParams.get("session_id");

  const { data, isLoading, isError } = useGetCheckoutSessionStatusQuery(sessionId, {
    skip: !sessionId,
  });

  if (!sessionId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Invalid Session</h2>
          <p className="text-gray-600 mb-4">No payment session found</p>
          <Button onClick={() => navigate("/")}>Back to Home</Button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-gray-600">Verifying your payment...</p>
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Payment Verification Failed</h2>
          <p className="text-gray-600 mb-4">Unable to verify payment status</p>
          <Button onClick={() => navigate("/")}>Back to Home</Button>
        </div>
      </div>
    );
  }

  const { booking, hotel, status, customer_email, paymentStatus } = data;

  if (status === "complete" && paymentStatus === "PAID") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-2xl w-full mx-6">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-6">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
              <p className="text-gray-600">
                A confirmation email has been sent to {customer_email}
              </p>
            </div>

            <div className="border-t border-b py-6 mb-6 space-y-4">
              <div>
                <h2 className="text-xl font-bold mb-2">{hotel?.name}</h2>
                <p className="text-gray-600">{hotel?.location}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Check-in</p>
                  <p className="font-semibold">
                    {new Date(booking.checkIn).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Check-out</p>
                  <p className="font-semibold">
                    {new Date(booking.checkOut).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Guests</p>
                  <p className="font-semibold">{booking.guest}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Room Number</p>
                  <p className="font-semibold">{booking.roomNumber}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600">Booking ID</p>
                <p className="font-mono text-sm">{booking._id}</p>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Total Paid</span>
                <span className="text-2xl font-bold text-green-600">
                  ${booking.totalAmount}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-1">Payment Status: PAID</p>
            </div>

            <div className="space-y-3">
              <Button 
                onClick={() => navigate("/")} 
                className="w-full"
              >
                Back to Home
              </Button>
              <Button 
                variant="outline" 
                onClick={() => window.print()} 
                className="w-full"
              >
                Print Confirmation
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <XCircle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Payment Pending</h2>
        <p className="text-gray-600 mb-4">
          Your payment is still being processed
        </p>
        <Button onClick={() => navigate("/")}>Back to Home</Button>
      </div>
    </div>
  );
};

export default CompletePage;