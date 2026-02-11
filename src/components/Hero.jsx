import { FaGithub, FaLinkedin } from "react-icons/fa"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">

      {/* Background Glow Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-30"></div>

      <div className="relative max-w-5xl mx-auto text-center px-6">

        {/* Name */}
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Neelam Sujitha
          </span>
        </h1>

        {/* Role */}
        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Aspiring Full Stack Developer specializing in MERN stack and building
          scalable, user-friendly web applications.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col md:flex-row justify-center gap-4">

          <a
            href="#projects"
            className="
              bg-blue-600 text-white px-8 py-3 rounded-xl
              shadow-md hover:shadow-lg
              hover:bg-blue-700 transition-all duration-300
            "
          >
            View My Work
          </a>

          <a
            href="/resume.pdf"
            download
            className="
              border border-blue-600 text-blue-600 px-8 py-3 rounded-xl
              hover:bg-blue-600 hover:text-white
              transition-all duration-300
            "
          >
            Download Resume
          </a>

        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mt-10 text-gray-600 text-2xl">

          <a
            href="https://github.com/sujitha769"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-black transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>
    </section>
  )
}
