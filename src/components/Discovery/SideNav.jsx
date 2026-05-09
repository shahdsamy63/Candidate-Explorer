import { MapPin, Briefcase, Clock3, Star, Code2, ChevronDown, X, } from "lucide-react";

export default function SideNav({ isOpen, setIsOpen, candidates,selectedLocation,setSelectedLocation, selectedExperience, setSelectedExperience, selectedAvailability, setSelectedAvailability,selectedSkills,setSelectedSkills , resetFilters }) {

  const uniqueLocations = [
    ...new Set(candidates?.map((c) => c.location))
  ];

  const uniqueExperienceLevels = [
    ...new Set(candidates?.map((c) => c.yearsOfExperience))
  ].sort((a, b) => a - b);;

  const uniqueAvailability = [
    ...new Set(candidates?.map((c) => c.availability))
  ];

  const uniqueScores = [
    ...new Set(candidates?.map((c) => c.score))
  ].sort((a, b) => b - a);;

  const uniqueSkills = [
    ...new Set(candidates?.flatMap((c) => c.skills))
  ].sort();



  return (


    <>

      {/* Overlay (mobile only) */}
      <div onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-black/50  md:hidden transition-opacity duration-300
          ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`} />





      <aside className={` fixed md:static top-0  left-0 z-50 p-7
          w-80 h-screen  overflow-y-auto bg-[#0f172a] border-r border-white/10
          transform transition-transform duration-300  ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>

        {/* Title */}
        <div className="flex items-center justify-between mb-8 md:hidden">

          <p className="text-md text-center uppercase tracking-[3px] text-purple-400 font-bold">Candidate Filters</p>

          <button onClick={() => setIsOpen(false)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10">
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Filters */}
        <div className="space-y-6">


          {/* Location */}
          <div className="space-y-2">

            <label className="flex items-center gap-2 text-sm text-gray-200 font-medium">
              <MapPin className="w-4 h-4 text-purple-400" />
              Location
            </label>

            <div className="relative">

              <select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)} className="w-full appearance-none cursor-pointer bg-white/5 border border-white/10 text-white rounded-2xl px-4 py-3 pr-12
                outline-none transition-all duration-300 hover:border-purple-500/50 focus:border-purple-500 focus:ring-2focus:ring-purple-500/20">


                <option value="" className="bg-[#0f172a] text-white">All Locations</option>

                {uniqueLocations.map((location) => (
                  <option key={location} value={location} className="bg-[#1e293b] text-purple-300">
                    {location}
                  </option>
                ))}

              </select>

              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400 " />

            </div>

          </div>


          {/* Experience */}
          <div className="space-y-2">

            <label className="flex items-center gap-2 text-sm text-gray-200 font-medium">
              <Briefcase className="w-4 h-4 text-blue-400" />
              Experience
            </label>

            <div className="relative">

              <select value={selectedExperience} onChange={(e) => setSelectedExperience(e.target.value)} className="w-full appearance-none cursor-pointer bg-white/5 border border-white/10 text-white rounded-2xl px-4 py-3 pr-12 outline-none transition-all duration-300 hover:border-blue-500/50 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">

                <option value="" className="bg-[#0f172a] text-white">All Levels</option>
                {uniqueExperienceLevels.map((level) => (
                  <option key={level} value={level} className="bg-[#1e293b] text-blue-300">
                    {level}+ years
                  </option>
                ))}
              </select>

              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />

            </div>

          </div>


          {/* Availability */}
          <div className="space-y-2">

            <label className="flex items-center gap-2 text-sm text-gray-200 font-medium">
              <Clock3 className="w-4 h-4 text-green-400" />
              Availability
            </label>

            <div className="relative">

              <select value={selectedAvailability} onChange={(e) => setSelectedAvailability(e.target.value)} className="w-full appearance-none cursor-pointer bg-white/5 border border-white/10 text-white rounded-2xl px-4 py-3 pr-12 outline-none transition-all duration-300 hover:border-green-500/50 focus:border-green-500 focus:ring-2 focus:ring-green-500/20">

                <option value="" className="bg-[#0f172a] text-white">Any Time</option>
                {uniqueAvailability.map((availability) => (
                  <option key={availability} value={availability} className="bg-[#1e293b] text-green-300">
                    {availability}
                  </option>
                ))}

              </select>

              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-green-400" />

            </div>

          </div>


         

          {/* Skills */}
          <div className="space-y-4">

            <label className="flex items-center gap-2 text-sm text-gray-300 font-medium">
              <Code2 className="w-4 h-4 text-pink-400" />
              Skills
            </label>


            <div className="bg-white/5 border border-white/10 rounded-2xl p-2">


              <div className="max-h-32 overflow-y-auto custom-scrollbar pr-2 space-y-2">

                {uniqueSkills.map((skill) => (

                  <label key={skill} className="flex items-center gap-3 text-sm text-gray-200 cursor-pointer hover:text-pink-300 transition-all duration-300 rounded-xl px-2 py-2 hover:bg-white/5">

                    <input type="checkbox" checked={selectedSkills.includes(skill)} onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedSkills([...selectedSkills, skill]);
                      } else {
                        setSelectedSkills(selectedSkills.filter((s) => s !== skill));
                      }
                    }} className="w-4 h-4 rounded border-white/20 bg-white/10 accent-pink-500 cursor-pointer" />

                    {skill}

                  </label>

                ))}

              </div>

            </div>

          </div>

          <button
  onClick={resetFilters}
  className="w-full mt-6 py-3 cursor-pointer rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:opacity-90 transition"
>
  Reset Filters
</button>
        </div>

      </aside>
    </>

  )
}