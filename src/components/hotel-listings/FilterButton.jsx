import { SlidersHorizontal } from "lucide-react";

function FilterButton({ showFilters, setShowFilters, activeFiltersCount }) {
    return (
        <button
            onClick={()=> setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border rounded-lg "
        >
            <SlidersHorizontal className="w-5 h-5" />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
                <span className="bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-sm">
                    {activeFiltersCount}
                </span>
            )}
        </button>
    );
}
export default FilterButton;