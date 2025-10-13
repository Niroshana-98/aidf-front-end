import { DoorOpen, MapPin } from "lucide-react";

export const HotelHeaderSection = ({ hotel }) => (
  <div className="relative h-48 bg-gradient-to-r from-blue-600 to-purple-600">
    {hotel?.image ? (
      <img 
        src={hotel.image} 
        alt={hotel.name}
        className="w-full h-full object-cover"
      />
    ) : (
      <div className="w-full h-full flex items-center justify-center">
        <DoorOpen className="w-16 h-16 text-white/50" />
      </div>
    )}
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">{hotel?.name}</h2>
          {hotel?.location && (
            <div className="flex items-center text-white/90">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="text-sm">{hotel.location}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
);