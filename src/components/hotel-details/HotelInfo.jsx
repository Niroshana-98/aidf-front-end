import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users, Medal, DoorOpen, CheckCircle2, Building, Bed, Bath,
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
  <>
    {/* Room Type & Details */}
    <div className="pb-8 border-b">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold mb-3">
            {roomTypeNames[hotel.roomType] || hotel.roomType} in {hotel.city}
          </h2>
          <div className="flex items-center gap-3 text-gray-700">
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{hotel.maxGuests} guests</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Building className="h-4 w-4" />
              <span>bedroom</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Bed className="h-4 w-4" />
              <span>{hotel.beds} beds</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>bath</span>
            </div>
          </div>
        </div>
        <Badge variant="outline" className="text-xs font-semibold px-3 py-1">
          {hotel.category.toUpperCase()}
        </Badge>
      </div>

      {/* Quick features */}
      <div className="grid grid-cols-1 gap-4">
        <div className="flex items-start gap-4 py-4">
          <Medal className="h-6 w-6 mt-1" />
          <div>
            <p className="font-semibold">Outstanding hospitality</p>
            <p className="text-sm text-gray-600">
              Rated {hotel.rating > 0 ? hotel.rating.toFixed(1) : "0"}/5 by recent guests
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4 py-4">
          <DoorOpen className="h-6 w-6 mt-1" />
          <div>
            <p className="font-semibold">Self check-in</p>
            <p className="text-sm text-gray-600">Check yourself in with the front desk</p>
          </div>
        </div>
        {/*
        <div className="flex items-start gap-4 py-4">
          <CheckCircle2 className="h-6 w-6 mt-1" />
          <div>
            <p className="font-semibold">Free cancellation</p>
            <p className="text-sm text-gray-600">Cancel before 24 hours for a full refund</p>
          </div>
        </div>
        */}
      </div>
    </div>

    {/* Description */}
    <div className="py-8 border-b">
      <p className="text-gray-700 leading-relaxed text-base">{hotel.description}</p>
    </div>

    {/* Amenities */}
    <div className="py-8 border-b">
      <h3 className="text-2xl font-semibold mb-6">What this place offers</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {hotel.amenities && hotel.amenities.length > 0 ? (
          hotel.amenities.slice(0).map((amenity, index) => {
            const Icon = amenityIcons[amenity] || Home;
            return (
              <div key={index} className="flex items-center gap-4 py-2">
                <Icon className="h-6 w-6" />
                <span className="text-gray-700">{amenity}</span>
              </div>
            );
          })
        ) : (
          <p className="text-gray-500 italic col-span-2">No amenities listed</p>
        )}
      </div>
    </div>

    {/* Map Section */}
    <div className="py-8 border-b">
      <h3 className="text-2xl font-semibold mb-6">Where you'll be</h3>
      <div className="rounded-xl overflow-hidden border border-gray-200 mb-4">
        <div className="w-full h-[400px] bg-gray-100 relative">
          {hotel.latitude && hotel.longitude ? (
            <iframe
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${hotel.longitude-0.01},${hotel.latitude-0.01},${hotel.longitude+0.01},${hotel.latitude+0.01}&layer=mapnik&marker=${hotel.latitude},${hotel.longitude}`}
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
      <p className="font-semibold text-gray-900 mb-1">{hotel.city}, {hotel.country}</p>
      <p className="text-gray-600 mb-4">{hotel.address}</p>
      <p className="text-sm text-gray-600 leading-relaxed">
        Located in the heart of {hotel.city}, this property offers easy access to local attractions, 
        dining, and entertainment options. Perfect for both business and leisure travelers.
      </p>
    </div>

    {/* Contact */}
    <div className="py-8">
      <h3 className="text-2xl font-semibold mb-6">Contact information</h3>
      <div className="space-y-4">
        <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200">
          <div className="p-3 bg-gray-100 rounded-full">
            <Phone className="h-5 w-5" />
          </div>
          <div>
            <p className="font-medium text-sm text-gray-600">Phone</p>
            <a href={`tel:${hotel.phoneNumber}`} className="text-gray-900 hover:underline">
              {hotel.phoneNumber}
            </a>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200">
          <div className="p-3 bg-gray-100 rounded-full">
            <Mail className="h-5 w-5" />
          </div>
          <div>
            <p className="font-medium text-sm text-gray-600">Email</p>
            <a href={`mailto:${hotel.email}`} className="text-gray-900 hover:underline break-all">
              {hotel.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  </>
);

export default HotelInfo;