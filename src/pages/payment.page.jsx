import { useSearchParams, useNavigate } from "react-router-dom";
import { useGetBookingByIdQuery } from "@/lib/api";
import CheckoutForm from "@/components/CheckoutForm";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Loader2 } from "lucide-react";

const PaymentPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const bookingId = searchParams.get("bookingId");

  const { data: booking, isLoading, isError } = useGetBookingByIdQuery(bookingId, {
    skip: !bookingId,
  });

  if (!bookingId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">No Booking Found</h2>
          <p className="text-gray-600 mb-4">Please create a booking first</p>
          <Button onClick={() => navigate("/")}>Back to Home</Button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Booking Not Found</h2>
          <p className="text-gray-600 mb-4">Unable to load booking details</p>
          <Button onClick={() => navigate("/")}>Back to Home</Button>
        </div>
      </div>
    );
  }

  if (booking.paymentStatus === "PAID") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Already Paid</h2>
          <p className="text-gray-600 mb-4">This booking has already been paid</p>
          <Button onClick={() => navigate("/")}>Back to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 hover:bg-gray-100 rounded-full -ml-3"
        >
          <ChevronLeft className="h-5 w-5 mr-1" />
          <span className="font-medium">Back</span>
        </Button>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-3xl font-bold mb-4">Complete Your Payment</h1>
          
          <div className="border-t border-b py-4 mb-4">
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Hotel</span>
              <span className="font-semibold">{booking.hotelId?.name}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Check-in</span>
              <span className="font-semibold">
                {new Date(booking.checkIn).toLocaleDateString()}
              </span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Check-out</span>
              <span className="font-semibold">
                {new Date(booking.checkOut).toLocaleDateString()}
              </span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Guests</span>
              <span className="font-semibold">{booking.guest}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Room Number</span>
              <span className="font-semibold">{booking.roomNumber}</span>
            </div>
          </div>

          <div className="flex justify-between text-xl font-bold">
            <span>Total Amount</span>
            <span>${booking.totalAmount}</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <CheckoutForm bookingId={bookingId} />
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;