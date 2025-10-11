import { useSelector, useDispatch } from "react-redux";
import { clearSearch } from "@/lib/features/searchSlice";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw } from "lucide-react";

export default function NavSearchButton() {
  const dispatch = useDispatch();
  const { isSearchMode } = useSelector((state) => state.search);

  if (!isSearchMode) return null;

  return (
    <AnimatePresence>
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        onClick={() => dispatch(clearSearch())}
        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
      >
        <RefreshCw className="w-4 h-4" />
        <span className="hidden sm:inline">Show All Hotels</span>
        <span className="sm:hidden">All Hotels</span>
      </motion.button>
    </AnimatePresence>
  );
}