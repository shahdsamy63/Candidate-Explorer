import { Search } from "lucide-react";

export default function NotFound({ resetFilters }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">

      <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-5">
        <Search className="w-10 h-10 text-purple-400" />
      </div>

      <h2 className="text-2xl font-bold text-white mb-2">
        No Candidates Found
      </h2>

      <p className="text-gray-400 max-w-md">
        Try changing filters or search keyword to find matching candidates.
      </p>

      <button
        onClick={resetFilters}
        className="mt-6 px-6 py-3 cursor-pointer rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:opacity-90 transition"
      >
        Reset Search
      </button>

    </div>
  );
}