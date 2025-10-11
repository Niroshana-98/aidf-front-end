import { useState } from "react";
import Hero from "@/components/Hero";
import HotelListings from "@/components/HotelListings";

export default function HomePage() {
  const [searchMode, setSearchMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  // Clear search function
  const clearSearch = () => {
    setSearchMode(false);
    setSearchQuery("");
    setSearchResults([]);
  };

  return (
    <>
      <Hero
        onAISearch={(results, query) => {
          setSearchMode(true);
          setSearchResults(results);
          setSearchQuery(query);
        }}
        clearSearch={clearSearch}
        searchMode={searchMode}
      />
      <HotelListings
        searchMode={searchMode}
        searchQuery={searchQuery}
        searchResults={searchResults}
        clearSearch={clearSearch}
      />
    </>
  );
}
