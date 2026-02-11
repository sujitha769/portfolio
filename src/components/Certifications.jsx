const certifications = [
  {
    title: "Oracle cloud infrastructure 2025 certified AI Foundations associate",
    provider: "Oracle University",
    link: "https://drive.google.com/file/d/1iVlVXK8xEWD8fOD4VdX37omj8xDEHggn/view?usp=sharing",
  },
  {
    title: "Learning Path: Introduction to MongoDB",
    provider: "MongoDB University",
    link: "https://drive.google.com/file/d/1JbhouWUHTmr9qH9Up-JUqGo37ORdJWC9/view?usp=sharing",
  },
  {
    title: "2 weeks offline workshop on MERN stack",
    provider: "PurpleLane",
    link: "https://drive.google.com/file/d/1SzSYZq8JpbtKjByJrD7E5RK4ozF93e6J/view?usp=sharing",
  },
  {
    title: "Others",
    provider: "CodeChef,GeeksforGeeks,etc...",
    link: "https://drive.google.com/drive/folders/1o5ZKLE8MBLr0oE-1Gho-cIcCthzPN0eB",
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Certifications
        </h2>

        <p className="text-center text-gray-600 mb-14 max-w-2xl mx-auto">
          Courses and certifications that strengthened my technical foundation.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="
                group relative
                bg-white
                border border-gray-200
                rounded-2xl p-6 text-center
                shadow-sm
                hover:shadow-2xl hover:-translate-y-2
                transition-all duration-300
                overflow-hidden
              "
            >

              {/* Gradient Glow */}
              <div className="
                absolute inset-0 opacity-0 group-hover:opacity-100
                bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10
                transition duration-300
              " />

              <div className="relative z-10">

                <h3 className="font-semibold text-gray-900">
                  {cert.title}
                </h3>

                {/* Provider Badge */}
                <span className="
                  inline-block mt-3 text-xs font-medium
                  bg-gradient-to-r from-indigo-100 to-purple-100
                  text-indigo-700 px-3 py-1 rounded-full
                ">
                  {cert.provider}
                </span>

                {/* View Button */}
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    block mt-5 font-medium
                    text-indigo-600 hover:text-purple-600
                    transition
                  "
                >
                  View Certificate →
                </a>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}
