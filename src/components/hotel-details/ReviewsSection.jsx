import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

const ReviewsSection = ({ hotel, onAddReview, isAddReviewLoading }) => {
  return (
    <div className="mt-12 pt-8 border-t">
      <div className="flex items-center gap-3 mb-8">
        <Star className="h-6 w-6 fill-black" />
        <h3 className="text-2xl font-semibold">
          {hotel.rating > 0 ? hotel.rating.toFixed(2) : "New"} · {hotel.reviews?.length || 0} reviews
        </h3>
      </div>
      
      {hotel.reviews?.length > 0 ? (
        <>
          <div className="grid md:grid-cols-2 gap-8">
            {hotel.reviews.slice(0, 6).map((review, idx) => (
              <div key={idx} className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white font-semibold">
                    {review.user?.name?.[0] || 'A'}
                  </div>
                  <div>
                    <p className="font-semibold">{review.user?.name || 'Anonymous'}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(review.createdAt).toLocaleDateString('en-US', { 
                        month: 'long', 
                        year: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">{review.comment}</p>
              </div>
            ))}
          </div>
          
          {hotel.reviews.length > 6 && (
            <Button variant="outline" className="mt-8 border-black rounded-lg font-semibold">
              Show all {hotel.reviews.length} reviews
            </Button>
          )}
        </>
      ) : (
        <div className="text-center py-12 text-gray-500">
          <p>No reviews yet. Be the first to review!</p>
          <Button
            onClick={onAddReview}
            disabled={isAddReviewLoading}
            className="mt-4 bg-black hover:bg-gray-800"
          >
            {isAddReviewLoading ? "Adding..." : "Write a Review"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default ReviewsSection;