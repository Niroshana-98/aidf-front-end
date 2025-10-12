import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const ReviewsSection = ({ reviews = [] }) => {
  const calculateAverageRating = () => {
    if (!reviews || reviews.length === 0) return 0
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0)
    return (sum / reviews.length).toFixed(1)
  }

  const averageRating = calculateAverageRating()
  const displayedReviews = reviews.slice(0, 8)

  return (
    <div className="mt-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
          <h3 className="text-lg md:text-xl font-semibold">
            {averageRating > 0 ? averageRating : "New"} · {reviews.length} reviews
          </h3>
        </div>
      </div>

      {/* Review List */}
      {reviews && reviews.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedReviews.map((review) => (
            <Card
              key={review._id}
              className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-xl"
            >
              <CardContent className="p-4">
                {/* User info */}
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {review.userName?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{review.userName || "Guest"}</p>
                      <p className="text-xs text-gray-500">
                        {review.createdAt
                          ? new Date(review.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              year: "numeric",
                            })
                          : "Recently"}
                      </p>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= review.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Comment */}
                <p className="text-sm text-gray-700 leading-snug">
                  {review.comment?.length > 150
                    ? review.comment.slice(0, 150) + "..."
                    : review.comment}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 bg-gray-50 rounded-xl border border-gray-200">
          <p className="text-gray-600 text-sm">No reviews yet.</p>
        </div>
      )}
    </div>
  )
}

export default ReviewsSection
