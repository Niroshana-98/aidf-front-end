import { Badge } from "@/components/ui/badge";
import {
  Users, Medal, DoorOpen, Building, Bed, Bath,
  Phone, Mail, Wifi, Waves, Sparkles, Dumbbell, Utensils, Martini,
  Coffee, Plane, Car, Home, Wind, Dog, WashingMachine, Clock
} from "lucide-react";

const amenityIcons = {
  "Free WiFi": Wifi,
  "Swimming Pool": Waves,
  "Spa & Wellness": Sparkles,
  "Fitness Center": Dumbbell,
  "Restaurant": Utensils,
  "Bar/Lounge": Martini,
  "Room Service": Coffee,
  "Airport Shuttle": Plane,
  "Parking": Car,
  "Business Center": Home,
  "Concierge": Users,
  "Air Conditioning": Wind,
  "Pet Friendly": Dog,
  "Laundry Service": WashingMachine,
  "24-Hour Front Desk": Clock,
};

const roomTypeNames = {
  single: "Single Room",
  double: "Double Room",
  twin: "Twin Room",
  suite: "Suite",
  deluxe: "Deluxe Room",
  presidential: "Presidential Suite",
  studio: "Studio",
  apartment: "Apartment",
};

const HotelInfo = ({ hotel }) => (
  <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 text-gray-900">
    {/* Room Type & Details */}
    <div className="pb-8 border-b border-gray-200">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6 gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold mb-2 leading-snug">
            {roomTypeNames[hotel.roomType] || hotel.roomType} in{" "}
            <span className="text-indigo-600">{hotel.city}</span>
          </h2>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-gray-700 text-sm sm:text-base">
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{hotel.maxGuests} guests</span>
            </div>
            <span className="hidden sm:inline text-gray-400">•</span>
            <div className="flex items-center gap-1">
              <Building className="h-4 w-4" />
              <span>Bedroom</span>
            </div>
            <span className="hidden sm:inline text-gray-400">•</span>
            <div className="flex items-center gap-1">
              <Bed className="h-4 w-4" />
              <span>{hotel.beds} beds</span>
            </div>
            <span className="hidden sm:inline text-gray-400">•</span>
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>Bath</span>
            </div>
          </div>
        </div>
        <Badge
          variant="outline"
          className="text-xs font-semibold px-3 py-1 rounded-full border-gray-300"
        >
          {hotel.category.toUpperCase()}
        </Badge>
      </div>

      {/* Quick Features */}
      <div className="grid gap-4">
        <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-4">
          <Medal className="h-6 w-6 text-indigo-600" />
          <div>
            <p className="font-semibold text-gray-900">Outstanding hospitality</p>
            <p className="text-sm text-gray-600">
              Rated {hotel.rating > 0 ? hotel.rating.toFixed(1) : "0"}/5 by recent guests
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-4">
          <DoorOpen className="h-6 w-6 text-indigo-600" />
          <div>
            <p className="font-semibold text-gray-900">Self check-in</p>
            <p className="text-sm text-gray-600">Check yourself in with the front desk</p>
          </div>
        </div>
      </div>
    </div>

    {/* Description */}
    <div className="py-8 border-b border-gray-200">
      <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
        {hotel.description}
      </p>
    </div>

    {/* Amenities */}
    <div className="py-8 border-b border-gray-200">
      <h3 className="text-xl sm:text-2xl font-semibold mb-6">
        What this place offers
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {hotel.amenities && hotel.amenities.length > 0 ? (
          hotel.amenities.map((amenity, index) => {
            const Icon = amenityIcons[amenity] || Home;
            return (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <Icon className="h-5 w-5 text-indigo-600" />
                <span className="text-gray-800 text-sm sm:text-base">{amenity}</span>
              </div>
            );
          })
        ) : (
          <p className="text-gray-500 italic col-span-full">No amenities listed</p>
        )}
      </div>
    </div>

    {/* Map Section */}
    <div className="py-8 border-b border-gray-200">
      <h3 className="text-xl sm:text-2xl font-semibold mb-6">Where you'll be</h3>
      <div className="rounded-xl overflow-hidden border border-gray-200 mb-4 shadow-sm">
        <div className="w-full h-[300px] sm:h-[400px] bg-gray-100 relative">
          {hotel.latitude && hotel.longitude ? (
            <iframe
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${hotel.longitude - 0.01},${hotel.latitude - 0.01},${hotel.longitude + 0.01},${hotel.latitude + 0.01}&layer=mapnik&marker=${hotel.latitude},${hotel.longitude}`}
              allowFullScreen
              title="Hotel Location Map"
            />
          ) : (
            <div className="flex items-center justify-center h-full bg-gray-100">
              <p className="text-gray-500">Map location not available</p>
            </div>
          )}
        </div>
      </div>
      <p className="font-semibold text-gray-900 mb-1">
        {hotel.city}, {hotel.country}
      </p>
      <p className="text-gray-600 mb-3">{hotel.address}</p>
      <p className="text-sm text-gray-600 leading-relaxed">
        Located in the heart of {hotel.city}, this property offers easy access to
        attractions, dining, and entertainment — perfect for both business and leisure travelers.
      </p>
    </div>

    {/* Contact */}
    <div className="py-8">
      <h3 className="text-xl sm:text-2xl font-semibold mb-6">
        Contact information
      </h3>
      <div className="space-y-4">
        <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors">
          <div className="p-3 bg-indigo-50 rounded-full">
            <Phone className="h-5 w-5 text-indigo-600" />
          </div>
          <div>
            <p className="font-medium text-sm text-gray-600">Phone</p>
            <a
              href={`tel:${hotel.phoneNumber}`}
              className="text-gray-900 hover:underline text-base"
            >
              {hotel.phoneNumber}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors">
          <div className="p-3 bg-indigo-50 rounded-full">
            <Mail className="h-5 w-5 text-indigo-600" />
          </div>
          <div>
            <p className="font-medium text-sm text-gray-600">Email</p>
            <a
              href={`mailto:${hotel.email}`}
              className="text-gray-900 hover:underline break-all text-base"
            >
              {hotel.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default HotelInfo;
