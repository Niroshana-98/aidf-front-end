import { useState, useMemo, useEffect } from "react";
import HotelCard from "@/components/HotelCard";
import { useGetAllHotelsQuery, useGetAllLocationsQuery } from "@/lib/api";
import { Skeleton } from "./ui/skeleton";
import ViewToggle from "./hotel-listings/ViewToggle";
import FilterButton from "./hotel-listings/FilterButton";
import SortDropdown from "./hotel-listings/SortDropdown";
import LocationChips from "./hotel-listings/LocationChips";
import FiltersPanel from "./hotel-listings/FiltersPanel";
import Pagination from "./hotel-listings/Pagination";
import { useURLState } from "@/hooks/useURLState";
import { useFilterState } from "@/hooks/useFilterState";
import { useFilteredHotels } from "@/hooks/useFilteredHotels";

function HotelListings() {
  const itemsPerPage = 12;
  
  // View state
  const [viewMode, setViewMode] = useURLState("view", "grid");
  const [showFilters, setShowFilters] = useState(false);
  const [locationSearch, setLocationSearch] = useState("");

  // Filter states with URL persistence
  const {
    selectedLocations,
    setSelectedLocations,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy,
    selectedStars,
    setSelectedStars,
    selectedAmenities,
    setSelectedAmenities,
    minGuestRating,
    setMinGuestRating,
    currentPage,
    setCurrentPage,
    activeFiltersCount,
    clearAllFilters,
    handleLocationToggle,
    handleStarToggle,
    handleAmenityToggle,
  } = useFilterState();

  // Fetch data
  const {
    data: hotels,
    isLoading: isHotelsLoading,
    isError: isHotelsError,
  } = useGetAllHotelsQuery();

  const {
    data: locations,
    isLoading: isLocationsLoading,
  } = useGetAllLocationsQuery();

  // Get filtered and sorted hotels
  const { filteredAndSortedHotels, allAmenities } = useFilteredHotels({
    hotels,
    selectedLocations,
    priceRange,
    sortBy,
    selectedStars,
    selectedAmenities,
    minGuestRating,
  });

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedHotels.length / itemsPerPage);
  const paginatedHotels = filteredAndSortedHotels.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedLocations, priceRange, sortBy, selectedStars, selectedAmenities, minGuestRating]);

  const filteredLocations = locations?.filter(loc =>
    loc.name.toLowerCase().includes(locationSearch.toLowerCase())
  ) || [];

  const isLoading = isHotelsLoading || isLocationsLoading;

  if (isLoading) {
    return (
      <section className="px-8 py-8 lg:py-8">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Top trending hotels worldwide
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover the most trending hotels worldwide for an unforgettable experience.
          </p>
        </div>
        <div className="space-y-4">
          <Skeleton className="h-12 w-full" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} className="h-80" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (isHotelsError) {
    return (
      <section className="px-8 py-8 lg:py-8">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Top trending hotels worldwide
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover the most trending hotels worldwide for an unforgettable experience.
          </p>
        </div>
        <p className="text-red-500">Error loading hotels data</p>
      </section>
    );
  }

  return (
    <section className="px-8 py-8 lg:py-8">
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Top trending hotels worldwide
        </h2>
        <p className="text-lg text-muted-foreground">
          Discover the most trending hotels worldwide for an unforgettable experience.
        </p>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <ViewToggle viewMode={viewMode} setViewMode={setViewMode} />
        
        <FilterButton
          showFilters={showFilters}
          setShowFilters={setShowFilters}
          activeFiltersCount={activeFiltersCount}
        />

        <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />

        <div className="ml-auto text-sm text-muted-foreground flex items-center">
          {filteredAndSortedHotels.length} hotels found
        </div>
      </div>

      <LocationChips
        selectedLocations={selectedLocations}
        handleLocationToggle={handleLocationToggle}
        setSelectedLocations={setSelectedLocations}
      />

      <FiltersPanel
        showFilters={showFilters}
        selectedLocations={selectedLocations}
        setSelectedLocations={setSelectedLocations}
        locationSearch={locationSearch}
        setLocationSearch={setLocationSearch}
        filteredLocations={filteredLocations}
        handleLocationToggle={handleLocationToggle}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        selectedStars={selectedStars}
        handleStarToggle={handleStarToggle}
        allAmenities={allAmenities}
        selectedAmenities={selectedAmenities}
        handleAmenityToggle={handleAmenityToggle}
        minGuestRating={minGuestRating}
        setMinGuestRating={setMinGuestRating}
        activeFiltersCount={activeFiltersCount}
        clearAllFilters={clearAllFilters}
      />

      {/* Hotels Display */}
      {paginatedHotels.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-xl text-muted-foreground mb-2">No hotels found</p>
          <p className="text-sm text-muted-foreground mb-4">
            Try adjusting your filters to see more results
          </p>
          <button
            onClick={clearAllFilters}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <>
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                : "space-y-4"
            }
          >
            {paginatedHotels.map(hotel => (
              <HotelCard key={hotel._id} hotel={hotel} viewMode={viewMode} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={setCurrentPage}
          />
        </>
      )}
    </section>
  );
}

export default HotelListings;