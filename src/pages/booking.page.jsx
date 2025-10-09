import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  useGetHotelByIdQuery, 
  useCreateBookingMutation,
  useCheckRoomAvailabilityQuery
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Loader2, MapPin, Star, AlertCircle, CheckCircle } from "lucide-react";
import BookingCard from "@/components/hotel-details/BookingCard";

const BookingPage = () => {
  const { _id } = useParams();
  const navigate = useNavigate();
  const { data: hotel, isLoading, isError } = useGetHotelByIdQuery(_id);
  const [createBooking, { isLoading: isCreatingBooking }] = useCreateBookingMutation();

  // Booking State
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const [guests, setGuests] = useState(1);
  const [nights, setNights] = useState(0);

  // Check room availability when dates change
  const { data: availabilityData, isFetching: isCheckingAvailability } = useCheckRoomAvailabilityQuery(
    {
      hotelId: _id,
      checkIn: checkInDate?.toISOString(),
      checkOut: checkOutDate?.toISOString(),
    },
    {
      skip: !checkInDate || !checkOutDate,
    }
  );

  // Calculate nights when dates change
  useEffect(() => {
    if (checkInDate && checkOutDate) {
      const diffTime = Math.abs(checkOutDate - checkInDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setNights(diffDays);
    } else {
      setNights(0);
    }
  }, [checkInDate, checkOutDate]);

  const handleConfirmBooking = async () => {
    if (!checkInDate || !checkOutDate) {
      alert("Please select check-in and check-out dates");
      return;
    }
    if (guests < 1 || guests > hotel.maxGuests) {
      alert(`Please select between 1 and ${hotel.maxGuests} guests`);
      return;
    }

    // Check availability before booking
    if (availabilityData && !availabilityData.isAvailable) {
      alert(`All ${hotel.totalRooms} rooms are fully booked for these dates. Please try different dates.`);
      return;
    }

    try {
      // Create booking (backend assigns room number)
      const booking = await createBooking({
        hotelId: _id,
        checkIn: checkInDate.toISOString(),
        checkOut: checkOutDate.toISOString(),
        guests: guests,
      }).unwrap();

      // Navigate to payment page
      navigate(`/booking/payment?bookingId=${booking._id}`);
    } catch (error) {
      console.error("Failed to create booking:", error);
      
      // Handle specific errors
      if (error.data?.message?.includes("fully booked")) {
        alert(error.data.message);
      } else if (error.data?.message) {
        alert(error.data.message);
      } else {
        alert("Failed to create booking. Please try again.");
      }
    }
  };

  const calculateSubtotal = () => hotel.price * nights;
  const calculateServiceFee = () => Math.round(calculateSubtotal() * 0.1);
  const calculateTotal = () => calculateSubtotal() + calculateServiceFee();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !hotel) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Hotel Not Found</h2>
          <p className="text-gray-600 mb-4">Unable to load hotel details</p>
          <Button onClick={() => navigate("/")}>Back to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-20 py-6">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 hover:bg-gray-100 rounded-full -ml-3"
        >
          <ChevronLeft className="h-5 w-5 mr-1" />
          <span className="font-medium">Back</span>
        </Button>

        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Confirm and pay</h1>
          <p className="text-gray-600">Complete your booking details below</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-16">
          {/* Left: Hotel Info */}
          <div className="lg:col-span-2">
            {/* Hotel Summary Card */}
            <div className="border rounded-xl p-6 mb-8">
              <div className="flex gap-6">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-32 h-32 rounded-lg object-cover flex-shrink-0"
                />
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h2 className="text-xl font-bold mb-1">{hotel.name}</h2>
                      <div className="flex items-center gap-2 text-gray-600 text-sm">
                        <MapPin className="w-4 h-4" />
                        <span>{hotel.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-sm">
                        {hotel.rating > 0 ? hotel.rating.toFixed(2) : "New"}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
                    <div>
                      <span className="text-gray-600">Category: </span>
                      <span className="font-semibold capitalize">{hotel.category}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Room Type: </span>
                      <span className="font-semibold capitalize">{hotel.roomType}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Max Guests: </span>
                      <span className="font-semibold">{hotel.maxGuests}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Total Rooms: </span>
                      <span className="font-semibold">{hotel.totalRooms || 5}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Room Availability Alert */}
            {checkInDate && checkOutDate && (
              <div className="mb-8">
                {isCheckingAvailability ? (
                  <div className="border rounded-xl p-4 bg-gray-50">
                    <div className="flex items-center gap-3">
                      <Loader2 className="w-5 h-5 animate-spin text-gray-600" />
                      <p className="text-gray-600">Checking room availability...</p>
                    </div>
                  </div>
                ) : availabilityData ? (
                  <div className={`border rounded-xl p-4 ${
                    availabilityData.isAvailable 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-red-50 border-red-200'
                  }`}>
                    <div className="flex items-start gap-3">
                      {availabilityData.isAvailable ? (
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className={`font-semibold ${
                          availabilityData.isAvailable ? 'text-green-900' : 'text-red-900'
                        }`}>
                          {availabilityData.isAvailable 
                            ? `${availabilityData.availableRooms} room(s) available`
                            : 'Fully Booked'}
                        </p>
                        <p className={`text-sm ${
                          availabilityData.isAvailable ? 'text-green-700' : 'text-red-700'
                        }`}>
                          {availabilityData.isAvailable
                            ? `${availabilityData.bookedRooms} of ${availabilityData.totalRooms} rooms booked for these dates`
                            : `All ${availabilityData.totalRooms} rooms are booked for these dates. Please try different dates.`}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            )}

            {/* Trip Details Section */}
            <div className="border-b pb-8 mb-8">
              <h2 className="text-2xl font-bold mb-6">Your trip</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold mb-1">Dates</p>
                    <p className="text-gray-600 text-sm">
                      {checkInDate && checkOutDate 
                        ? `${checkInDate.toLocaleDateString()} - ${checkOutDate.toLocaleDateString()}`
                        : "Select dates in the booking card"}
                    </p>
                  </div>
                  {nights > 0 && (
                    <p className="text-sm text-gray-600">
                      {nights} {nights === 1 ? "night" : "nights"}
                    </p>
                  )}
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold mb-1">Guests</p>
                    <p className="text-gray-600 text-sm">
                      {guests} {guests === 1 ? "guest" : "guests"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hotel Description */}
            <div className="border-b pb-8 mb-8">
              <h2 className="text-2xl font-bold mb-4">About this hotel</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                {hotel.description}
              </p>

              {hotel.amenities && hotel.amenities.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold mb-3">Amenities</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {hotel.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-black rounded-full"></div>
                        <span className="text-sm text-gray-700">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Cancellation Policy */}
            <div className="pb-8">
              <h2 className="text-2xl font-bold mb-4">Cancellation policy</h2>
              <p className="text-gray-700 leading-relaxed">
                Free cancellation before check-in. After that, cancel up to 24 hours before check-in and get a 50% refund, minus the service fee.
              </p>
            </div>
          </div>

          {/* Right: Booking Card */}
          <div className="lg:col-span-1">
            <BookingCard
              hotel={hotel}
              checkInDate={checkInDate}
              checkOutDate={checkOutDate}
              guests={guests}
              nights={nights}
              onCheckInChange={setCheckInDate}
              onCheckOutChange={setCheckOutDate}
              onGuestsChange={setGuests}
              onReserve={handleConfirmBooking}
              calculateSubtotal={calculateSubtotal}
              calculateServiceFee={calculateServiceFee}
              calculateTotal={calculateTotal}
              isLoading={isCreatingBooking}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;