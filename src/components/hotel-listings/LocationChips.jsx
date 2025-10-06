import { X } from "lucide-react";

function LocationChips({ selectedLocations, handleLocationToggle, setSelectedLocations }) {
  if (selectedLocations.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {selectedLocations.map(loc => (
        <div
          key={loc}
          className="flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
        >
          <span>{loc}</span>
          <button
            onClick={() => handleLocationToggle(loc)}
            className="hover:bg-primary/20 rounded-full p-0.5"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      ))}
      <button
        onClick={() => setSelectedLocations([])}
        className="px-3 py-1 text-sm text-muted-foreground hover:text-foreground"
      >
        Clear all
      </button>
    </div>
  );
}

export default LocationChips;