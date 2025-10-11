import { useState } from "react";
import { motion } from "framer-motion";
import { Star, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

export default function HotelCard({ hotel, viewMode = "grid" }) {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = Array.isArray(hotel.image) ? hotel.image : [hotel.image];

  const handlePrevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const handleViewDetails = () => navigate(`/hotels/${hotel._id}`);
  const handleBookNow = (e) => {
    e.stopPropagation();
    navigate(`/hotels/${hotel._id}/book`);
  };

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
    hover: { scale: 1.02, transition: { duration: 0.2 } },
  };

  const imageVariants = {
    enter: { opacity: 0, scale: 1.05 },
    center: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
    exit: { opacity: 0, scale: 0.95 },
  };

  if (viewMode === "list") {
    return (
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover="hover"
        className="flex flex-col md:flex-row gap-4 border rounded-2xl overflow-hidden bg-card hover:shadow-xl transition-shadow"
      >
        {/* Image Section */}
        <div className="relative w-full md:w-80 h-64 md:h-auto flex-shrink-0 overflow-hidden">
          <motion.img
            key={currentImageIndex}
            src={images[currentImageIndex]}
            alt={hotel.name}
            variants={imageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full h-full object-cover"
          />

          {images.length > 1 && (
            <>
              <button
                onClick={handlePrevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full backdrop-blur-sm shadow"
              >
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full backdrop-blur-sm shadow"
              >
                <ChevronRight className="w-5 h-5 text-gray-700" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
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

        {/* Content */}
        <CardContent className="flex-1 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{hotel.name}</h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{hotel.location || hotel.city}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded-lg">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{hotel.rating?.toFixed(1) || "N/A"}</span>
              </div>
            </div>

            {hotel.description && (
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {hotel.description}
              </p>
            )}

            {hotel.amenities?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {hotel.amenities.slice(0, 5).map((amenity, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-1 bg-muted rounded-full"
                  >
                    {amenity}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div>
              <span className="text-2xl font-bold">${hotel.price}</span>
              <span className="text-sm text-muted-foreground"> /night</span>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleViewDetails}>
                View Details
              </Button>
              <Button onClick={handleBookNow}>Book Now</Button>
            </div>
          </div>
        </CardContent>
      </motion.div>
    );
  }

  // 🏨 GRID VIEW
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className="border rounded-2xl overflow-hidden bg-card hover:shadow-xl transition-shadow"
    >
      {/* Image */}
      <div className="relative h-56 group overflow-hidden">
        <motion.img
          key={currentImageIndex}
          src={images[currentImageIndex]}
          alt={hotel.name}
          variants={imageVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="w-full h-full object-cover"
        />

        {images.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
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

        <div className="absolute top-2 right-2 flex items-center gap-1 bg-white/80 backdrop-blur-sm px-2 py-1 rounded-lg shadow">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium">{hotel.rating?.toFixed(1) || "N/A"}</span>
        </div>
      </div>

      {/* Content */}
      <CardContent className="p-4">
        <h3 className="text-lg font-semibold mb-1 line-clamp-1">{hotel.name}</h3>
        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
          <MapPin className="w-4 h-4" />
          <span className="line-clamp-1">{hotel.location || hotel.city}</span>
        </div>

        {hotel.amenities?.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {hotel.amenities.slice(0, 3).map((a, idx) => (
              <span key={idx} className="text-xs px-2 py-1 bg-muted rounded-full">
                {a}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-2xl font-bold">${hotel.price}</span>
            <span className="text-sm text-muted-foreground"> /night</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={handleViewDetails}>
            View Details
          </Button>
          <Button className="flex-1" onClick={handleBookNow}>
            Book Now
          </Button>
        </div>
      </CardContent>
    </motion.div>
  );
}
