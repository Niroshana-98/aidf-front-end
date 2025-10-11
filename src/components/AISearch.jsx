import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Sparkles, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setQuery, clearSearch } from "@/lib/features/searchSlice";

export default function AISearch() {
  const dispatch = useDispatch();
  const { query, isSearchMode } = useSelector((state) => state.search);
  const [value, setValue] = useState("");

  // Sync local value with Redux query
  useEffect(() => {
    setValue(query);
  }, [query]);

  // Handle Escape key to clear search
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isSearchMode) {
        handleClear();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isSearchMode]);

  function handleSearch() {
    if (!value.trim()) return;
    dispatch(setQuery(value));
    // Scroll to results section
    const resultsSection = document.getElementById("hotel-listings");
    if (resultsSection) {
      resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleClear() {
    setValue("");
    dispatch(clearSearch());
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleSearch();
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="w-full max-w-3xl mx-auto px-2"
    >
      <div className="relative group">
        {/* Glowing border effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
        
        {/* Search container */}
        <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="relative flex-1 flex items-center">
            <Sparkles className="absolute left-5 w-5 h-5 text-purple-500" />
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Describe your ideal destination..."
              className="flex-1 pl-12 pr-12 py-4 text-slate-900 placeholder-slate-400 focus:outline-none text-base sm:text-lg"
            />
            
            {/* Clear button (shows when there's text) */}
            <AnimatePresence>
              {value && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={handleClear}
                  className="absolute right-3 p-1 rounded-full hover:bg-slate-100 transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-5 h-5 text-slate-400 hover:text-slate-600" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
          
          {/* Search button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSearch}
            className="sm:m-2 m-3 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:from-blue-700 hover:to-purple-700 transition-all text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!value.trim()}
          >
            AI Search
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.button>
        </div>

        {/* Search mode indicator (shows when in search mode) */}
        <AnimatePresence>
          {isSearchMode && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-3 text-center text-sm text-slate-200"
            >
              Press <kbd className="px-2 py-1 bg-white/20 rounded border border-white/30">Esc</kbd> to show all hotels
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}