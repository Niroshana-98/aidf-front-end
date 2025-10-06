import { Grid3x3, List } from "lucide-react";

function ViewToggle({ viewMode, setViewMode }) {
  return (
    <div className="flex gap-2 border rounded-lg p-1">
      <button
        onClick={() => setViewMode("grid")}
        className={`p-2 rounded ${
          viewMode === "grid" ? "bg-primary text-primary-foreground" : "hover:bg-muted"
        }`}
      >
        <Grid3x3 className="w-5 h-5" />
      </button>
      <button
        onClick={() => setViewMode("list")}
        className={`p-2 rounded ${
          viewMode === "list" ? "bg-primary text-primary-foreground" : "hover:bg-muted"
        }`}
      >
        <List className="w-5 h-5" />
      </button>
    </div>
  );
}

export default ViewToggle;