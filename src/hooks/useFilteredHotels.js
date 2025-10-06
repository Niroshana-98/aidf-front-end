import { useMemo } from "react";

export function useFilteredHotels({
  hotels,
  selectedLocations,
  priceRange,
  sortBy,
  selectedStars,
  selectedAmenities,
  minGuestRating,
}) {
  // Get all unique amenities from hotels
  const allAmenities = useMemo(() => {
    if (!hotels) return [];
    const amenitiesSet = new Set();
    hotels.forEach(hotel => {
      hotel.amenities?.forEach(amenity => amenitiesSet.add(amenity));
    });
    return Array.from(amenitiesSet);
  }, [hotels]);

  // Filter and sort hotels
  const filteredAndSortedHotels = useMemo(() => {
    if (!hotels) return [];

    let filtered = [...hotels];

    // Location filter
    if (selectedLocations.length > 0) {
      filtered = filtered.filter(hotel =>
        selectedLocations.some(loc => 
          hotel.location?.toLowerCase().includes(loc.toLowerCase()) || 
          hotel.city?.toLowerCase().includes(loc.toLowerCase())
        )
      );
    }

    // Price filter
    filtered = filtered.filter(
      hotel => hotel.price >= priceRange.min && hotel.price <= priceRange.max
    );

    // Star rating filter
    if (selectedStars.length > 0) {
      filtered = filtered.filter(hotel => {
        const hotelStars = Math.floor(hotel.rating || 0);
        return selectedStars.includes(hotelStars);
      });
    }

    // Amenities filter
    if (selectedAmenities.length > 0) {
      filtered = filtered.filter(hotel =>
        selectedAmenities.every(amenity => hotel.amenities?.includes(amenity))
      );
    }

    // Guest rating filter
    if (minGuestRating > 0) {
      filtered = filtered.filter(hotel => (hotel.rating || 0) >= minGuestRating);
    }

    // Sorting
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default: // featured
        break;
    }

    return filtered;
  }, [hotels, selectedLocations, priceRange, sortBy, selectedStars, selectedAmenities, minGuestRating]);

  return {
    filteredAndSortedHotels,
    allAmenities,
  };
}