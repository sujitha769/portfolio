export default function About() {
  return (
    <section id="about" className="py-16 bg-gray-50">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-900">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Profile Image */}
        {/* Profile Image */}
<div className="flex justify-center">
  <div className="border-t border-r border-black rounded-xl p-1">
    <img
      src="/profile.jpeg"
      alt="Profile"
      className="w-64 h-64 object-cover rounded-xl shadow-md"
    />
  </div>
</div>

          {/* Text Content */}
          <div className="space-y-4 text-gray-700 leading-relaxed">

            <p>
              I am a Computer Science student passionate about building modern
              and scalable web applications. I specialize in MERN stack
              development and enjoy solving real-world problems using
              technology.
            </p>

            <p>
              I have experience building full-stack applications, AI-powered
              projects, and WordPress plugins. I love learning new technologies
              and continuously improving my development skills.
            </p>

            <p>
              My goal is to become a skilled Full Stack Developer and contribute
              to innovative software solutions.
            </p>

          </div>

        </div>

       {/* Stats Section */}
<div className="flex flex-wrap justify-center gap-6 mt-12">

  <div className="backdrop-blur-md bg-white/60 border border-white/40 rounded-xl px-8 py-4 shadow-sm flex items-center gap-4">
    <span className="text-3xl font-bold text-indigo-600">3+</span>
    <span className="text-gray-700 text-sm font-medium">Projects</span>
  </div>

  <div className="backdrop-blur-md bg-white/60 border border-white/40 rounded-xl px-8 py-4 shadow-sm flex items-center gap-4">
    <span className="text-3xl font-bold text-indigo-600">7+</span>
    <span className="text-gray-700 text-sm font-medium">Technologies</span>
  </div>

  <div className="backdrop-blur-md bg-white/60 border border-white/40 rounded-xl px-8 py-4 shadow-sm flex items-center gap-4">
    <span className="text-3xl font-bold text-indigo-600">1+</span>
    <span className="text-gray-700 text-sm font-medium">Years Coding</span>
  </div>

</div>


      </div>

    </section>
  )
}