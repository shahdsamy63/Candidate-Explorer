export default function ProfileSections({ candidate }) {

  return (
    <div className="space-y-6">

      {/* ABOUT */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

        <h2 className="text-2xl text-pink-400  font-bold mb-4">
          About
        </h2>

        <p className="text-gray-300 leading-8">
          {candidate.summary}
        </p>

      </div>


      {/* EXPERIENCE */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

        <h2 className="text-2xl text-pink-400  font-bold mb-6">Experience</h2>

        <div className="space-y-8">

          {candidate.experience.map((item, index) => (

            <div key={index}>

              <h3 className="text-lg font-semibold">{item.title}</h3>

              <p className="text-purple-400 mt-1">{item.company}</p>

              <p className="text-sm text-gray-500 mt-1">{item.start} — {item.end}</p>

              <ul className="mt-4 space-y-2 text-gray-300">

                {item.highlights.map((highlight, i) => (
                  <li key={i}>
                    • {highlight}
                  </li>
                ))}

              </ul>

            </div>

          ))}

        </div>

      </div>


      {/* PROJECTS */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

        <h2 className="text-2xl font-semibold mb-6  text-pink-400  "> Projects</h2>

        <div className="space-y-6">

          {candidate.projects.map((project, index) => (

            <div key={index}>

              <h3 className="text-lg font-semibold">{project.name}</h3>

              <p className="text-gray-400 mt-2">{project.description}</p>

              <div className="flex flex-wrap gap-3 mt-4">

                {project.tech.map((tech, i) => (

                  <span key={i}
                    className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-sm">
                    {tech}
                  </span>

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>


      {/* NOTES */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

        <h2 className="text-2xl font-semibold mb-6 text-pink-400">Notes</h2>

        <div className="space-y-4">

          {candidate.notes.map((note, index) => (

            <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-4">

              <p className="text-gray-300">"{note.text}"</p>

              <p className="text-sm text-gray-500 mt-3">{note.date}</p>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}