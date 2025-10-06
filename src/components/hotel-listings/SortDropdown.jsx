"use client";

import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { ListFilter } from "lucide-react";

export default function SortSelect({ sortBy, setSortBy }) {
  return (
    <Select value={sortBy} onValueChange={(v) => setSortBy(v)}>
      <SelectTrigger className="w-56 flex items-center gap-2">
        <ListFilter className="w-4 h-4" />
        <SelectValue placeholder="Sort By" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="featured">Featured</SelectItem>
        <SelectItem value="price-low">Price: Low to High</SelectItem>
        <SelectItem value="price-high">Price: High to Low</SelectItem>
        <SelectItem value="rating">Rating: High to Low</SelectItem>
        <SelectItem value="name">Name: A-Z</SelectItem>
      </SelectContent>
    </Select>
  );
}
