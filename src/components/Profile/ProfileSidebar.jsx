import { Link, Globe, GitBranch } from "lucide-react";

export default function ProfileSidebar({ candidate }) {

  return (
    <div className="space-y-6">

      {/* EDUCATION */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

        <h2 className="text-xl text-pink-400 font-semibold mb-4">Academic Background</h2>
        <p className="text-gray-300">{candidate.education}</p>

      </div>


      {/* LANGUAGES */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

        <h2 className="text-xl text-pink-400 font-semibold mb-4">Languages</h2>

        <div className="flex flex-wrap gap-3">

          {candidate.languages.map((lang, index) => (

            <span key={index} className="px-3 py-2 rounded-full bg-blue-500/10 text-blue-300 text-sm">
              {lang}
            </span>

          ))}

        </div>

      </div>


      {/* LINKS */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

        <h2 className="text-xl font-semibold mb-5">Online Presence</h2>

        <div className="space-y-3">

          <a href={candidate.links.github} target="_blank"
            className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition">
            <GitBranch className="w-5 h-5" />
            GitHub
          </a>

          <a href={candidate.links.linkedin} target="_blank"
            className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition">
            <Link className="w-5 h-5" />
            LinkedIn
          </a>

          <a href={candidate.links.portfolio} target="_blank"
            className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition">
            <Globe className="w-5 h-5" />
            Portfolio
          </a>

        </div>

      </div>

    </div>
  );
}