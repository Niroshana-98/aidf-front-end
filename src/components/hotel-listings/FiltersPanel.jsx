"use client";

import { X } from "lucide-react";
import LocationFilter from "./filters/LocationFilter";
import PriceRangeFilter from "./filters/PriceRangeFilter";
import StarRatingFilter from "./filters/StarRatingFilter";
import AmenitiesFilter from "./filters/AmenitiesFilter";
import CustomerRatingFilter from "./filters/GuestRatingFilter";

function FiltersPanel({
  showFilters,
  selectedLocations,
  setSelectedLocations,
  locationSearch,
  setLocationSearch,
  filteredLocations,
  handleLocationToggle,
  priceRange,
  setPriceRange,
  selectedStars,
  handleStarToggle,
  allAmenities,
  selectedAmenities,
  handleAmenityToggle,
  minCustomerRating,
  setMinCustomerRating,
  activeFiltersCount,
  clearAllFilters,
}) {
  if (!showFilters) return null;

  return (
    <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl p-6 mb-6 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-xl shadow-sm">
          <LocationFilter
            selectedLocations={selectedLocations}
            setSelectedLocations={setSelectedLocations}
            locationSearch={locationSearch}
            setLocationSearch={setLocationSearch}
            filteredLocations={filteredLocations}
            handleLocationToggle={handleLocationToggle}
          />
        </div>

        <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-xl shadow-sm">
          <PriceRangeFilter priceRange={priceRange} setPriceRange={setPriceRange} />
        </div>

        <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-xl shadow-sm">
          <StarRatingFilter selectedStars={selectedStars} handleStarToggle={handleStarToggle} />
        </div>

        <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-xl shadow-sm">
          <AmenitiesFilter allAmenities={allAmenities} selectedAmenities={selectedAmenities} handleAmenityToggle={handleAmenityToggle} />
        </div>

        <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-xl shadow-sm">
          <CustomerRatingFilter 
            minCustomerRating={minCustomerRating} 
            setMinCustomerRating={setMinCustomerRating} 
          />
        </div>
      </div>

      {activeFiltersCount > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-slate-700 flex justify-end">
          <button
            onClick={clearAllFilters}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-50 dark:bg-red-800 text-red-600 dark:text-red-200 text-sm font-medium hover:bg-red-100 dark:hover:bg-red-700 transition"
          >
            <X className="w-4 h-4" />
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}

export default FiltersPanel;
