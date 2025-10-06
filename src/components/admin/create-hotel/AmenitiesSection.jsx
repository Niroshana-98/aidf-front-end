import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Wifi,
  Coffee,
  Car,
  Utensils,
  Waves,
  Dumbbell,
  Plane,
  Building,
  User,
  Wind,
  Dog,
  WashingMachine,
  Clock,
  Martini,
  Sparkles,
} from "lucide-react";

export function AmenitiesSection({ selectedAmenities, toggleAmenity }) {
    const AMENITY_OPTIONS = [
        { icon: Wifi, label: "Free WiFi" },
        { icon: Waves, label: "Swimming Pool" },
        { icon: Sparkles, label: "Spa & Wellness" },
        { icon: Dumbbell, label: "Fitness Center" },
        { icon: Utensils, label: "Restaurant" },
        { icon: Martini, label: "Bar/Lounge" },
        { icon: Coffee, label: "Room Service" },
        { icon: Plane, label: "Airport Shuttle" },
        { icon: Car, label: "Parking" },
        { icon: Building, label: "Business Center" },
        { icon: User, label: "Concierge" },
        { icon: Wind, label: "Air Conditioning" },
        { icon: Dog, label: "Pet Friendly" },
        { icon: WashingMachine, label: "Laundry Service" },
        { icon: Clock, label: "24-Hour Front Desk" },
    ];
  return (
    <Card className="border-none shadow-lg">
      <CardHeader>
        <CardTitle>Amenities</CardTitle>
        <CardDescription>Select available amenities at this hotel</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {AMENITY_OPTIONS.map((amenity) => {
            const Icon = amenity.icon;
            const isSelected = selectedAmenities.includes(amenity.label);
            return (
              <Button
                key={amenity.label}
                type="button"
                variant="outline"
                className={`h-auto py-4 flex flex-col items-center gap-2 ${
                  isSelected
                    ? "border-black bg-black text-white hover:bg-gray-800"
                    : "hover:border-gray-400"
                }`}
                onClick={() => toggleAmenity(amenity.label)}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs">{amenity.label}</span>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}