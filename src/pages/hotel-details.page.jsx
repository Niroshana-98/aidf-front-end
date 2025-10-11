import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { 
  useGetHotelByIdQuery, 
  useAddReviewMutation
} from "@/lib/api";
import { useUser } from "@clerk/clerk-react";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";

import LoadingSkeleton from "../components/hotel-details/LoadingSkeleton";
import ErrorDisplay from "../components/hotel-details/ErrorDisplay";
import SuccessAlert from "../components/hotel-details/SuccessAlert";
import HotelHeader from "../components/hotel-details/HotelHeader";
import PhotoGallery from "../components/hotel-details/PhotoGallery";
import HotelInfo from "../components/hotel-details/HotelInfo";
import ReviewsSection from "../components/hotel-details/ReviewsSection";


const HotelDetailsPage = () => {
  const { _id } = useParams();
  const navigate = useNavigate();
  const { data: hotel, isLoading, isError, error } = useGetHotelByIdQuery(_id);
  const [addReview, { isLoading: isAddReviewLoading }] = useAddReviewMutation();
  const { user } = useUser();

  // UI State
  const [showSuccess, setShowSuccess] = useState(false);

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

  const handleBookNow = () => {
    navigate(`/hotels/${_id}/book`);
  };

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

        {/* Book Now CTA */}
        <div className="my-8 bg-gradient-to-r from-primary to-primary/80 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Ready to Book?</h2>
              <p className="text-white/90">
                Starting from <span className="text-3xl font-bold">${hotel.price}</span> per night
              </p>
            </div>
            <Button 
              onClick={handleBookNow}
              size="lg"
              variant="secondary"
              className="px-8 py-6 text-lg"
            >
              Book Now
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-1 gap-16">
          <HotelInfo hotel={hotel} />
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