import { Link } from "react-router-dom";

export default function CandidateCard({ candidate }) {

  return (

    <Link to={`/profile/${candidate.id}`}>
      <div className="group space-y-5 bg-gradient-to-br from-white/[0.07] to-white/3 border border-white/10 rounded-3xl p-5 hover:border-purple-500/40
        hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 cursor-pointer">



        {/* TOP */}
        <div className="flex items-start justify-between gap-4">

          {/* LEFT */}
          <div className="flex items-start gap-4">



            {/* Avatar */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-purple-500/20 shrink-0">
              {candidate.fullName[0].toUpperCase()}
            </div>



            {/* Info */}
            <div>

              <h2 className="text-white font-semibold text-lg group-hover:text-purple-400 transition-all duration-200">
                {candidate.fullName}
              </h2>

              <p className="text-gray-400 text-sm mt-1 leading-relaxed">
                {candidate.headline}
              </p>

            </div>

          </div>




          {/* RIGHT */}
          <div className="flex flex-col items-center gap-2">

            {/* Score */}
            <div className="px-4 py-1.5 rounded-2xl bg-green-500/10 border border-green-400/20 backdrop-blur-sm shadow-lg shadow-green-500/10">

              <p className="text-green-400 font-bold text-sm tracking-wide text-nowrap">{candidate.score}% Match</p>

            </div>

            {/* Status */}
            <div className="px-3 py-1 rounded-xl bg-white/4 border border-white/10 backdrop-blur-sm">

              <p className="text-gray-300 text-xs font-medium text-nowrap">{candidate.status}</p>

            </div>

          </div>

        </div>


        {/* SUMMARY */}
        <p className="text-gray-300 text-sm leading-relaxed">
          {candidate.summary}
        </p>


        {/* SKILLS */}
        <div className="flex flex-wrap gap-2">

          {candidate.skills.map((skill) => (

            <span key={skill}
              className="text-xs px-3 py-1.5 rounded-full bg-purple-500/10
              text-purple-300 border border-purple-500/20 hover:bg-purple-500/20 transition-all duration-200">

              {skill}
            </span>

          ))}

        </div>


        {/* FOOTER */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-gray-400 border-t border-white/10 pt-4 px-4">

          <span className="flex items-center gap-1">📍 {candidate.location}</span>

          <span className="flex items-center gap-1">💼 {candidate.yearsOfExperience}y Experience</span>

          <span className="flex items-center gap-1">🕒 Updated {candidate.updatedAt}</span>

        </div>

      </div>
    </Link>
  );
}