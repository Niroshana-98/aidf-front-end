import { useState } from "react";
import { Star, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function HotelCard({ hotel, viewMode = "grid" }) {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Handle multiple images or single image
  const images = Array.isArray(hotel.image) ? hotel.image : [hotel.image];
  
  const handlePrevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleViewDetails = () => {
    navigate(`/hotels/${hotel._id}`);
  };

  const handleBookNow = (e) => {
    e.stopPropagation();
    // Navigate to booking page with date selection
    navigate(`/hotels/${hotel._id}/book`);
  };

  if (viewMode === "list") {
    return (
      <div className="flex flex-col md:flex-row gap-4 border rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-card">
        {/* Image Section */}
        <div className="relative w-full md:w-80 h-64 md:h-auto flex-shrink-0">
          <img
            src={images[currentImageIndex]}
            alt={hotel.name}
            className="w-full h-full object-cover"
          />
          
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-1 rounded-full"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-1 rounded-full"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                {images.map((_, idx) => (
                  <div
                    key={idx}
                    className={`w-2 h-2 rounded-full ${
                      idx === currentImageIndex ? "bg-white" : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Content Section */}
        <div className="flex-1 p-4 flex flex-col">
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-xl font-bold mb-1">{hotel.name}</h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{hotel.location || hotel.city}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{hotel.rating?.toFixed(1) || "N/A"}</span>
              </div>
            </div>

            {hotel.description && (
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {hotel.description}
              </p>
            )}

            {hotel.amenities && hotel.amenities.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {hotel.amenities.slice(0, 5).map((amenity, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-1 bg-muted rounded-full"
                  >
                    {amenity}
                  </span>
                ))}
                {hotel.amenities.length > 5 && (
                  <span className="text-xs px-2 py-1 bg-muted rounded-full">
                    +{hotel.amenities.length - 5} more
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-3 border-t">
            <div>
              <span className="text-2xl font-bold">${hotel.price}</span>
              <span className="text-sm text-muted-foreground"> /night</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleViewDetails}
                className="px-4 py-2 border rounded-lg hover:bg-muted transition-colors"
              >
                View Details
              </button>
              <button
                onClick={handleBookNow}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid View
  return (
    <div className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-card">
      {/* Image Carousel */}
      <div className="relative h-56 group">
        <img
          src={images[currentImageIndex]}
          alt={hotel.name}
          className="w-full h-full object-cover"
        />
        
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {images.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full ${
                    idx === currentImageIndex ? "bg-white" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}

        <div className="absolute top-2 right-2 flex items-center gap-1 bg-white px-2 py-1 rounded">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold text-sm">{hotel.rating?.toFixed(1) || "N/A"}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold mb-2 line-clamp-1">{hotel.name}</h3>
        
        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
          <MapPin className="w-4 h-4" />
          <span className="line-clamp-1">{hotel.location || hotel.city}</span>
        </div>

        {hotel.amenities && hotel.amenities.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {hotel.amenities.slice(0, 3).map((amenity, idx) => (
              <span
                key={idx}
                className="text-xs px-2 py-1 bg-muted rounded-full"
              >
                {amenity}
              </span>
            ))}
            {hotel.amenities.length > 3 && (
              <span className="text-xs px-2 py-1 bg-muted rounded-full">
                +{hotel.amenities.length - 3}
              </span>
            )}
          </div>
        )}

        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-2xl font-bold">${hotel.price}</span>
            <span className="text-sm text-muted-foreground"> /night</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleViewDetails}
            className="flex-1 px-4 py-2 border rounded-lg hover:bg-muted transition-colors text-sm"
          >
            View Details
          </button>
          <button
            onClick={handleBookNow}
            className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default HotelCard;