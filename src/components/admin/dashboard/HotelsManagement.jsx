import { Hotel, Search, Loader2, SlidersHorizontal } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { HotelCard } from "./HotelCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

export function HotelsManagement({
  searchQuery,
  onSearchChange,
  isLoading,
  isError,
  error,
  hotels,
  onDeleteHotel
}) {
  const [sortBy, setSortBy] = useState("name");
  const [filterCategory, setFilterCategory] = useState("all");

  // Apply sorting
  const sortedHotels = [...hotels].sort((a, b) => {
    switch (sortBy) {
      case "name":
        return a.name.localeCompare(b.name);
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "availability":
        return b.availableRooms - a.availableRooms;
      default:
        return 0;
    }
  });

  // Apply category filter
  const filteredHotels = filterCategory === "all" 
    ? sortedHotels 
    : sortedHotels.filter(hotel => hotel.category === filterCategory);

  return (
    <Card className="border-none shadow-lg">
      <CardHeader>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Hotel className="h-5 w-5" />
                Manage Hotels
              </CardTitle>
              <CardDescription>
                View and manage your properties ({filteredHotels.length} hotels)
              </CardDescription>
            </div>
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name, city, or country..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex items-center gap-2 flex-1">
              <SlidersHorizontal className="h-4 w-4 text-gray-500" />
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name (A-Z)</SelectItem>
                  <SelectItem value="price-low">Price (Low to High)</SelectItem>
                  <SelectItem value="price-high">Price (High to Low)</SelectItem>
                  <SelectItem value="rating">Rating (High to Low)</SelectItem>
                  <SelectItem value="availability">Most Available</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="luxury">Luxury</SelectItem>
                <SelectItem value="boutique">Boutique</SelectItem>
                <SelectItem value="business">Business</SelectItem>
                <SelectItem value="resort">Resort</SelectItem>
                <SelectItem value="budget">Budget</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="h-10 w-10 animate-spin text-gray-400 mb-4" />
            <p className="text-gray-500">Loading hotels...</p>
          </div>
        ) : isError ? (
          <div className="text-center py-16 bg-red-50 rounded-lg">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Hotel className="h-8 w-8 text-red-600" />
            </div>
            <p className="text-red-600 font-semibold mb-2">Failed to load hotels</p>
            <p className="text-sm text-gray-500">
              {error?.data?.message || "Please try again later"}
            </p>
          </div>
        ) : filteredHotels.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Hotel className="h-8 w-8 text-gray-400" />
            </div>
            <p className="text-gray-600 font-medium mb-2">
              {searchQuery || filterCategory !== "all" 
                ? "No hotels found" 
                : "No hotels available"}
            </p>
            <p className="text-sm text-gray-500">
              {searchQuery || filterCategory !== "all"
                ? "Try adjusting your search or filters"
                : "Get started by adding your first hotel"}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredHotels.map((hotel) => (
              <HotelCard
                key={hotel._id}
                hotel={hotel}
                onDelete={onDeleteHotel}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}