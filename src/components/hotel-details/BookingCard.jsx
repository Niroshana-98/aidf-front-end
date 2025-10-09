import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Loader2 } from "lucide-react";
import DatePicker from "./DatePicker";
import GuestPicker from "./GuestPicker";

const BookingCard = ({
  hotel,
  checkInDate,
  checkOutDate,
  guests,
  nights,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
  onReserve,
  calculateSubtotal,
  calculateServiceFee,
  calculateTotal,
  isLoading = false,
}) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showGuestPicker, setShowGuestPicker] = useState(false);

  return (
    <div className="sticky top-24">
      <Card className="border border-gray-300 rounded-xl shadow-xl">
        <CardContent className="p-6">
          {/* Price */}
          <div className="mb-6">
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-2xl font-semibold">${hotel.price}</span>
              <span className="text-gray-600">night</span>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <Star className="h-4 w-4 fill-black" />
              <span className="font-semibold">
                {hotel.rating > 0 ? hotel.rating.toFixed(2) : "New"}
              </span>
              <span className="text-gray-600">({hotel.reviews?.length || 0} reviews)</span>
            </div>
          </div>

          {/* Dates and Guests */}
          <div className="border border-gray-400 rounded-lg mb-4 overflow-hidden">
            <DatePicker
              checkInDate={checkInDate}
              checkOutDate={checkOutDate}
              nights={nights}
              price={hotel.price}
              showDatePicker={showDatePicker}
              onShowDatePickerChange={setShowDatePicker}
              onCheckInChange={onCheckInChange}
              onCheckOutChange={onCheckOutChange}
            />

            <GuestPicker
              guests={guests}
              maxGuests={hotel.maxGuests}
              showGuestPicker={showGuestPicker}
              onShowGuestPickerChange={setShowGuestPicker}
              onGuestsChange={onGuestsChange}
            />
          </div>

          {/* Continue to Payment button */}
          <Button
            onClick={onReserve}
            disabled={!checkInDate || !checkOutDate || isLoading}
            className="w-full h-12 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-semibold rounded-lg mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                Processing...
              </>
            ) : (
              "Continue to Payment"
            )}
          </Button>

          <p className="text-center text-sm text-gray-600 mb-6">
            You won't be charged yet
          </p>

          {/* Price breakdown */}
          {nights > 0 && (
            <>
              <div className="space-y-3 pb-4 mb-4 border-b">
                <div className="flex justify-between text-sm">
                  <span className="underline text-gray-700">
                    ${hotel.price} x {nights} {nights === 1 ? "night" : "nights"}
                  </span>
                  <span className="text-gray-900">${calculateSubtotal()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="underline text-gray-700">Service fee</span>
                  <span className="text-gray-900">${calculateServiceFee()}</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>${calculateTotal()}</span>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BookingCard;