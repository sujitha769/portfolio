const projects = [
  {
    title: "Mini Event Platform",
    description:
      "A full-stack event booking platform with JWT-based authentication where users can create events with a title and photo, manage them using complete CRUD operations, and set a participant limit for each event. The system also supports RSVP functionality, ensuring users can join events until the defined capacity is reached",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    link: "https://singular-starship-d914e5.netlify.app/",
  },
  {
    title: "Nyayasetu",
    description:
      "An AI-powered legal assistant that maps IPC sections with BNS using RAG-based retrieval.",
    tech: ["React", "AI", "RAG", "APIs"],
    link: "https://legal-chatbot-frontend.netlify.app/",
  },
  {
    title: "Task-Management-System",
    description:
      "Developed a task management system with JWT-based authentication allowing users to create and manage projects and tasks using full CRUD operations. The application includes task priority, deadlines, and a dashboard displaying running, completed, and pending task statistics",
    tech: ["React", "Node.js", "Cloudinary"],
    link: "https://github.com/sujitha769/task-management-system",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Projects
        </h2>

        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
          A selection of projects that demonstrate my ability to design, build,
          and think through real-world problems.
        </p>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-10">

          {projects.map((project) => (
            <div
              key={project.title}
              className="
                group relative
                bg-white
                border border-gray-200
                rounded-2xl p-8
                shadow-sm
                hover:shadow-2xl hover:-translate-y-2
                transition-all duration-300
                overflow-hidden
              "
            >

              {/* Gradient Glow Hover */}
              <div
                className="
                  absolute inset-0 opacity-0 group-hover:opacity-100
                  bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10
                  transition duration-300
                "
              />

              <div className="relative z-10">

                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-900">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-gray-600 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="
                        text-xs font-medium
                        bg-gradient-to-r from-indigo-100 to-purple-100
                        text-indigo-700
                        px-3 py-1 rounded-full
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Link */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-block mt-6 font-medium
                    text-indigo-600 hover:text-purple-600
                    transition
                  "
                >
                  View Project →
                </a>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}
