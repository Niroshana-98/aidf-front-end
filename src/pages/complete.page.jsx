import { useSearchParams } from "react-router-dom";
import { useGetCheckoutSessionStatusQuery } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

import { SuccessHeader } from "@/components/complete/SuccessHeader";
import { EmailConfirmationBanner } from "@/components/complete/EmailConfirmationBanner";
import { HotelHeaderSection } from "@/components/complete/HotelHeaderSection";
import { GuestInfoSection } from "@/components/complete/GuestInfoSection";
import { BookingDetailsGrid } from "@/components/complete/BookingDetailsGrid";
import { BookingReference } from "@/components/complete/BookingReference";
import { PaymentSummary } from "@/components/complete/PaymentSummary";
import { ActionButtons } from "@/components/complete/ActionButtons";
import { ReviewForm } from "@/components/complete/ReviewForm";
import { AdditionalInfoCards } from "@/components/complete/AdditionalInfoCards";
import {
  InvalidSessionError,
  PaymentVerificationError,
  PaymentPendingState,
} from "@/components/complete/ErrorStates";
import { LoadingSkeleton } from "@/components/complete/LoadingSkeleton";

const CompletePage = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const { data, isLoading, isError } = useGetCheckoutSessionStatusQuery(sessionId, {
    skip: !sessionId,
  });

  if (!sessionId) return <InvalidSessionError />;
  if (isLoading) return <LoadingSkeleton />;
  if (isError || !data) return <PaymentVerificationError />;

  const { booking, hotel, paymentStatus } = data;

  if (paymentStatus === "PAID") {
    const checkInDate = new Date(booking.checkIn);
    const checkOutDate = new Date(booking.checkOut);
    const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <SuccessHeader />
          <EmailConfirmationBanner email={booking.customerEmail} />

          <Card className="shadow-xl border-0 overflow-hidden mb-6">
            <CardContent className="p-0">
              <HotelHeaderSection hotel={hotel} />
              <div className="p-6 md:p-8">
                <div className="flex items-center mb-6">
                  <Sparkles className="w-5 h-5 text-purple-600 mr-2" />
                  <h3 className="text-xl font-semibold">Your Booking Details</h3>
                </div>

                <GuestInfoSection booking={booking} />
                <BookingDetailsGrid 
                  booking={booking} 
                  checkInDate={checkInDate} 
                  checkOutDate={checkOutDate} 
                  nights={nights} 
                />
                <BookingReference bookingId={booking._id} />
                <PaymentSummary totalAmount={booking.totalAmount} />
                <ActionButtons />
              </div>
            </CardContent>
          </Card>

          {/* ✅ Only show review form — no review list or header */}
          <div className="space-y-6">
            <ReviewForm hotelId={hotel._id} />
          </div>

          <AdditionalInfoCards />
        </div>
      </div>
    );
  }

  return <PaymentPendingState />;
};

export default CompletePage;
