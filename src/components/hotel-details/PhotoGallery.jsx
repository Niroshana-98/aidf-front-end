import { Button } from "@/components/ui/button";
import { Grid3x3, Share2, Heart } from "lucide-react";

const PhotoGallery = ({ images, hotelName, onShowAll, onShare }) => (
  <div className="relative mb-8">
    <div className="grid grid-cols-4 gap-2 h-[480px] rounded-xl overflow-hidden">
      <div className="col-span-2 row-span-2 cursor-pointer hover:brightness-95 transition-all">
        <img
          src={images[0]}
          alt="Main view"
          className="w-full h-full object-cover"
          onClick={onShowAll}
        />
      </div>
      {images.slice(1).map((photo, idx) => (
        <div key={idx} className="cursor-pointer hover:brightness-95 transition-all">
          <img
            src={photo}
            alt={`View ${idx + 2}`}
            className="w-full h-full object-cover"
            onClick={onShowAll}
          />
        </div>
      ))}
    </div>

    <div className="absolute top-6 right-6 flex gap-2">
      <Button
        variant="outline"
        size="sm"
        className="bg-white hover:bg-gray-50 border-gray-300 rounded-lg"
        onClick={onShare}
      >
        <Share2 className="h-4 w-4 mr-2" />
        Share
      </Button>
    </div>
  </div>
);

export default PhotoGallery;