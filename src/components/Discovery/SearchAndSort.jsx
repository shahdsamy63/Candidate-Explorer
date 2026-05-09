import { Search, SlidersHorizontal } from "lucide-react";

export default function SearchAndSort({ filteredCandidates, search, setSearch, sortBy, setSortBy }) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

      {/* LEFT */}
      <div>

        <h1 className="text-lg md:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
          Candidate Explorer
        </h1>
        <p className="text-gray-400 text-sm">
          Found <span className="text-pink-400 font-semibold">{filteredCandidates.length}</span> matching candidates
        </p>
      </div>

      {/* RIGHT */}
      <div className="flex flex-col sm:flex-row gap-3">

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name"
            className="w-full sm:w-72 pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white outline-none focus:border-purple-500"
          />
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2">

          <SlidersHorizontal className="w-4 h-4 text-purple-500" />

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-transparent text-white outline-none cursor-pointer">
            <option value="score" className="bg-[#0f172a]">Sort by Score</option>
            <option value="experience" className="bg-[#0f172a]">Experience</option>
            <option value="updated" className="bg-[#0f172a]">Recently Updated</option>
          </select>

        </div>

      </div>
    </div>
  );
}