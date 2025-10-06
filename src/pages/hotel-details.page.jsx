import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { 
  useGetHotelByIdQuery, 
  useAddReviewMutation,
  useCreateBookingMutation 
} from "@/lib/api";
import { useUser } from "@clerk/clerk-react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Loader2 } from "lucide-react";

import LoadingSkeleton from "../components/hotel-details/LoadingSkeleton";
import ErrorDisplay from "../components/hotel-details/ErrorDisplay";
import SuccessAlert from "../components/hotel-details/SuccessAlert";
import HotelHeader from "../components/hotel-details/HotelHeader";
import PhotoGallery from "../components/hotel-details/PhotoGallery";
import HotelInfo from "../components/hotel-details/HotelInfo";
import BookingCard from "../components/hotel-details/BookingCard";
import ReviewsSection from "../components/hotel-details/ReviewsSection";

const HotelDetailsPage = () => {
  const { _id } = useParams();
  const navigate = useNavigate();
  const { data: hotel, isLoading, isError, error } = useGetHotelByIdQuery(_id);
  const [addReview, { isLoading: isAddReviewLoading }] = useAddReviewMutation();
  const [createBooking, { isLoading: isCreatingBooking }] = useCreateBookingMutation();
  const { user } = useUser();

  // UI State
  const [showSuccess, setShowSuccess] = useState(false);

  // Booking State
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const [guests, setGuests] = useState(1);
  const [nights, setNights] = useState(0);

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

  const handleAddReview = async () => {
    try {
      await addReview({
        hotelId: _id,
        comment: "This is a test review",
        rating: 5,
      }).unwrap();
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error("Failed to add review:", error);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: hotel.name,
        text: `Check out ${hotel.name} in ${hotel.location}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  const handleReserve = async () => {
    if (!checkInDate || !checkOutDate) {
      alert("Please select check-in and check-out dates");
      return;
    }
    if (guests < 1 || guests > hotel.maxGuests) {
      alert(`Please select between 1 and ${hotel.maxGuests} guests`);
      return;
    }

    try {
      // Create booking
      const booking = await createBooking({
        hotelId: _id,
        checkIn: checkInDate.toISOString(),
        checkOut: checkOutDate.toISOString(),
        guests: guests,
        roomNumber: Math.floor(Math.random() * 300) + 100, // Random room number
      }).unwrap();

      // Navigate to payment page
      navigate(`/booking/payment?bookingId=${booking._id}`);
    } catch (error) {
      console.error("Failed to create booking:", error);
      alert("Failed to create booking. Please try again.");
    }
  };

  const calculateSubtotal = () => hotel.price * nights;
  const calculateServiceFee = () => Math.round(calculateSubtotal() * 0.1);
  const calculateTotal = () => calculateSubtotal() + calculateServiceFee();

  if (isLoading) return <LoadingSkeleton />;
  if (isError) return <ErrorDisplay error={error} onBack={() => navigate(-1)} />;

  return (
    <div className="min-h-screen bg-white">
      <SuccessAlert show={showSuccess} onClose={() => setShowSuccess(false)} />

      <div className="max-w-7xl mx-auto px-6 lg:px-20 py-6">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 hover:bg-gray-100 rounded-full -ml-3"
        >
          <ChevronLeft className="h-5 w-5 mr-1" />
          <span className="font-medium">Back</span>
        </Button>

        <HotelHeader hotel={hotel} />

        <PhotoGallery
          images={[hotel.image, hotel.image, hotel.image, hotel.image, hotel.image]}
          hotelName={hotel.name}
          onShare={handleShare}
        />

        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <HotelInfo hotel={hotel} />
          </div>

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
              onReserve={handleReserve}
              calculateSubtotal={calculateSubtotal}
              calculateServiceFee={calculateServiceFee}
              calculateTotal={calculateTotal}
              isLoading={isCreatingBooking}
            />
          </div>
        </div>

        <ReviewsSection
          hotel={hotel}
          onAddReview={handleAddReview}
          isAddReviewLoading={isAddReviewLoading}
        />
      </div>
    </div>
  );
};

export default HotelDetailsPage;