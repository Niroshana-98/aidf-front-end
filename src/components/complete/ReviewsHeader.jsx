import { Star } from "lucide-react";

export const ReviewsHeader = ({ reviews }) => {
  const averageRating = reviews && reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-2xl font-bold text-gray-900 flex items-center">
        <Star className="w-6 h-6 text-yellow-400 mr-2 fill-yellow-400" />
        Hotel Reviews
      </h3>
      {reviews && reviews.length > 0 && (
        <div className="text-right">
          <div className="text-3xl font-bold text-gray-900">{averageRating}</div>
          <p className="text-sm text-gray-600">{reviews.length} reviews</p>
        </div>
      )}
    </div>
  );
};