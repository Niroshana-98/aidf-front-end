import { Badge } from "@/components/ui/badge";
import { Star, MapPin } from "lucide-react";

const HotelHeader = ({ hotel }) => (
  <div className="mb-6">
    {/* Hotel Name */}
    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
      {hotel.name}
    </h1>

    {/* Rating & Location Section */}
    <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 text-sm text-gray-700">
      {/* Rating and Reviews */}
      <div className="flex items-center gap-2 mb-1 sm:mb-0">
        <span className="font-semibold text-sm text-gray-900">
          {hotel.rating > 0 ? hotel.rating.toFixed(0) : "New"}
        </span>
        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
        <span className="text-gray-800 font-medium">Hotel</span>
        <span className="text-gray-500">
          ({hotel.reviews?.length || 0}{" "}
          {hotel.reviews?.length === 1 ? "review" : "reviews"})
        </span>
      </div>

      <span className="hidden sm:inline text-gray-400">•</span>

      {/* Location */}
      <div className="flex items-center gap-1 underline font-medium cursor-pointer hover:text-blue-600">
        <MapPin className="h-4 w-4 text-blue-500" />
        <span>{hotel.location}</span>
      </div>
    </div>
  </div>
);

export default HotelHeader;
