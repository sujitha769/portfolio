const skills = [
  { name: "JavaScript", level: "Intermediate" },
  { name: "React.js", level: "Intermediate" },
  { name: "Node.js", level: "Intermediate" },
  { name: "Express.js", level: "Intermediate" },
  { name: "MongoDB", level: "Intermediate" },
  { name: "Tailwind CSS", level: "Intermediate" },
  { name: "REST APIs", level: "Advanced" },
  { name: "Git & GitHub", level: "Intermediate" },
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Skills & Technologies
        </h2>

        <p className="text-center text-gray-600 mb-14 max-w-2xl mx-auto">
          Technologies I use to build scalable and high-performance applications.
        </p>

        {/* Skill Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {skills.map((skill) => (
            <div
              key={skill.name}
              className="
                relative group
                bg-white/70 backdrop-blur-lg
                border border-gray-200
                rounded-2xl p-6
                shadow-sm
                overflow-hidden
                transition-all duration-300
                hover:-translate-y-2 hover:shadow-2xl
              "
            >

              {/* Gradient Glow */}
              <div className="
                absolute inset-0 opacity-0 group-hover:opacity-100
                bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10
                transition duration-300
              " />

              {/* Content */}
              <div className="relative z-10 text-center">

                <h3 className="text-lg font-semibold text-gray-800">
                  {skill.name}
                </h3>

                {/* Level Badge */}
                <span
                  className={`
                    inline-block mt-3 px-3 py-1 text-xs font-medium rounded-full
                    ${
                      skill.level === "Advanced"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }
                  `}
                >
                  {skill.level}
                </span>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}
