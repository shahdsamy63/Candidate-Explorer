import SearchAndSort from "../../components/Discovery/SearchAndSort";
import SideNav from "../../components/Discovery/SideNav";
import CandidateCard from "../../components/Discovery/CandidateCard";
import { useState } from "react";
import candidates from './../../data/candidates';
import NotFound from "../../components/NotFound/NotFound";
import Navbar from "../../components/Discovery/Navbar";


export default function Discovery() {

  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedExperience, setSelectedExperience] = useState("");
  const [selectedAvailability, setSelectedAvailability] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [sortBy, setSortBy] = useState("score");

  const [isOpen, setIsOpen] = useState(false);

  const handleMenuClick = () => {
    setIsOpen(!isOpen);
  }
  const resetFilters = () => {
    setSelectedLocation("");
    setSelectedExperience("");
    setSelectedAvailability("");
    setSelectedSkills([]);
    setSearch("");
    setSortBy("score");
  };


  const filteredCandidates = candidates.filter((candidate) => {

    const matchesSearch = candidate.fullName.toLowerCase().includes(search.toLowerCase());
    const matchesLocation = !selectedLocation || candidate.location.includes(selectedLocation);
    const matchesExperience = !selectedExperience || candidate.yearsOfExperience === Number(selectedExperience);
    const matchesAvailability = !selectedAvailability || candidate.availability === selectedAvailability;

    const matchesSkills =
      selectedSkills.length === 0 ||
      selectedSkills.every((skill) =>
        candidate.skills.includes(skill)
      );

    return (matchesSearch && matchesLocation && matchesExperience && matchesAvailability && matchesSkills);

  })

    .sort((a, b) => {

      if (sortBy === "score") {
        return b.score - a.score;
      }

      if (sortBy === "experience") {
        return b.yearsOfExperience - a.yearsOfExperience;
      }

      if (sortBy === "updated") {
        return new Date(b.updatedAt) - new Date(a.updatedAt);
      }


      return 0;

    });

  return (
    <div className="bg-[#0f172a] min-h-screen">

      <Navbar isOpen={isOpen} setIsOpen={setIsOpen} handleMenuClick={handleMenuClick} />

      <div className="flex">


        <SideNav isOpen={isOpen} setIsOpen={setIsOpen} candidates={candidates}
          selectedLocation={selectedLocation} setSelectedLocation={setSelectedLocation}
          selectedExperience={selectedExperience} setSelectedExperience={setSelectedExperience}
          selectedAvailability={selectedAvailability} setSelectedAvailability={setSelectedAvailability}
          selectedSkills={selectedSkills} setSelectedSkills={setSelectedSkills}
          resetFilters={resetFilters}

        />



        <div className="flex-1 container mx-auto px-4 sm:px-6 py-8">

          <SearchAndSort filteredCandidates={filteredCandidates} search={search} setSearch={setSearch} sortBy={sortBy} setSortBy={setSortBy} />

          {/* GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-15">
           {filteredCandidates.length === 0 ? (
              <NotFound resetFilters={resetFilters} />
            ) : (
              filteredCandidates.map((candidate) => (
                <CandidateCard key={candidate.id} candidate={candidate} />
              ))
            )}
          </div>

        </div>

      </div>

    </div>
  );
}