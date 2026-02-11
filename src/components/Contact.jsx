import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-white"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">

        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Let's Connect
        </h2>

        <p className="text-gray-600 mb-12">
          I am open to internships, collaboration, and learning opportunities.
        </p>

        {/* Contact Buttons */}
        <div className="flex flex-col md:flex-row justify-center gap-6">

          {/* Email */}
          <a
            href="mailto:sujithaneelam579@gmail.com"
            className="
              group relative
              flex items-center justify-center gap-3
              bg-white border border-gray-200
              px-8 py-3 rounded-xl
              shadow-sm
              hover:shadow-xl hover:-translate-y-1
              transition-all duration-300
              overflow-hidden
            "
          >
            <div className="
              absolute inset-0 opacity-0 group-hover:opacity-100
              bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10
              transition duration-300
            " />

            <div className="relative z-10 flex items-center gap-3 text-indigo-600 font-medium">
              <FaEnvelope size={20} />
              Email Me
            </div>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/sujitha769"
            target="_blank"
            rel="noopener noreferrer"
            className="
              group relative
              flex items-center justify-center gap-3
              bg-white border border-gray-200
              px-8 py-3 rounded-xl
              shadow-sm
              hover:shadow-xl hover:-translate-y-1
              transition-all duration-300
              overflow-hidden
            "
          >
            <div className="
              absolute inset-0 opacity-0 group-hover:opacity-100
              bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10
              transition duration-300
            " />

            <div className="relative z-10 flex items-center gap-3 text-gray-800 font-medium">
              <FaGithub size={20} />
              GitHub
            </div>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="
              group relative
              flex items-center justify-center gap-3
              bg-white border border-gray-200
              px-8 py-3 rounded-xl
              shadow-sm
              hover:shadow-xl hover:-translate-y-1
              transition-all duration-300
              overflow-hidden
            "
          >
            <div className="
              absolute inset-0 opacity-0 group-hover:opacity-100
              bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10
              transition duration-300
            " />

            <div className="relative z-10 flex items-center gap-3 text-blue-600 font-medium">
              <FaLinkedin size={20} />
              LinkedIn
            </div>
          </a>

        </div>

      </div>
    </section>
  )
}
