import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "framer-motion";
import { 
  useGetHotelByIdQuery, 
  useAddReviewMutation,
  useGetReviewsForHotelQuery 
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
  const { user } = useUser();

  const { 
    data: hotel, 
    isLoading, 
    isError, 
    error 
  } = useGetHotelByIdQuery(_id);

  const { 
    data: reviews = [], 
    isLoading: reviewsLoading,
    refetch: refetchReviews
  } = useGetReviewsForHotelQuery(_id, {
    skip: !_id,
  });

  const [addReview, { isLoading: isAddReviewLoading }] = useAddReviewMutation();
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddReview = async (reviewData) => {
    try {
      await addReview({
        hotelId: _id,
        comment: reviewData.comment,
        rating: reviewData.rating,
      }).unwrap();

      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
      
      // Refetch reviews to show the new one
      refetchReviews();
    } catch (error) {
      console.error("Failed to add review:", error);
      throw error;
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

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.5, ease: "easeOut" },
    }),
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-white dark:bg-background"
    >
      <SuccessAlert show={showSuccess} onClose={() => setShowSuccess(false)} />

      {/* Page Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-4 sm:py-6 md:py-10">
        {/* Back Button */}
        <motion.div variants={fadeUp}>
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-4 sm:mb-6 hover:bg-muted rounded-full flex items-center gap-2"
          >
            <ChevronLeft className="h-5 w-5" />
            <span className="hidden sm:inline font-medium">Back</span>
          </Button>
        </motion.div>

        {/* Header Section */}
        <motion.div variants={fadeUp} custom={1}>
          <HotelHeader hotel={hotel} />
        </motion.div>

        {/* Photo Gallery */}
        <motion.div variants={fadeUp} custom={2}>
          <PhotoGallery
            images={[
              hotel.image,
              hotel.image,
              hotel.image,
              hotel.image,
              hotel.image,
            ]}
            hotelName={hotel.name}
            onShare={handleShare}
          />
        </motion.div>

        {/* Book Now Section */}
        <motion.div
          variants={fadeUp}
          custom={3}
          className="my-6 sm:my-10 bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-5 sm:p-8 text-white shadow-md"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
            <div className="text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Ready to Book?
              </h2>
              <p className="text-white/90 text-sm sm:text-base">
                Starting from{" "}
                <span className="text-3xl sm:text-4xl font-bold">
                  ${hotel.price}
                </span>{" "}
                per night
              </p>
            </div>

            <Button
              onClick={handleBookNow}
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto px-6 py-5 sm:py-6 text-lg font-semibold rounded-xl shadow-lg"
            >
              Book Now
            </Button>
          </div>
        </motion.div>

        {/* Info Section */}
        <motion.div variants={fadeUp} custom={4} className="mt-10">
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-10">
            <HotelInfo hotel={hotel} />
          </div>
        </motion.div>

        {/* Reviews Section */}
        <motion.div variants={fadeUp} custom={5} className="mt-12 sm:mt-16">
          <ReviewsSection
            hotel={hotel}
            reviews={reviews}
            onAddReview={handleAddReview}
            isAddReviewLoading={isAddReviewLoading}
            onReviewAdded={refetchReviews}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default HotelDetailsPage;