import { Badge } from "@/components/ui/badge";
import { Star, MapPin } from "lucide-react";

const HotelHeader = ({ hotel }) => (
  <div className="mb-6">
    <h1 className="text-3xl font-semibold mb-2">{hotel.name}</h1>
    <div className="flex items-center gap-4 text-sm flex-wrap">
      <div className="flex items-center gap-1">
        <Star className="h-4 w-4 fill-black" />
        <span className="font-semibold">
          {hotel.rating > 0 ? hotel.rating.toFixed(2) : "New"}
        </span>
        <span className="text-gray-600">({hotel.reviews?.length || 0} reviews)</span>
      </div>
      <span className="text-gray-600">•</span>
      <div className="flex items-center gap-1 underline font-semibold cursor-pointer hover:text-gray-700">
        <MapPin className="h-4 w-4" />
        <span>{hotel.location}</span>
      </div>
    </div>
  </div>
);

export default HotelHeader;