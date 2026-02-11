import { FaExternalLinkAlt } from "react-icons/fa"

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-white"
    >
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Experience
        </h2>

        {/* Experience Card */}
        <div
          className="
            group relative
            bg-white
            border border-gray-200
            rounded-2xl p-8
            shadow-sm
            hover:shadow-2xl hover:-translate-y-1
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

            {/* Role + Badge */}
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-xl font-semibold text-gray-900">
                Technical Intern
              </h3>

              <span className="
                text-xs font-medium
                bg-gradient-to-r from-green-100 to-emerald-100
                text-green-700 px-3 py-1 rounded-full
              ">
                Paid
              </span>
            </div>

            {/* Company + Offer Letter */}
            <div className="flex items-center gap-2 mt-2">
              <p className="text-indigo-600 font-medium">
                StartupVisors
              </p>

              <a
                href="https://drive.google.com/file/d/1X_dkHil1ASoVMU3NypC8fZgxcyX75Ga1/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-purple-600 transition"
                title="View Offer Letter"
              >
                <FaExternalLinkAlt size={12} />
              </a>
            </div>

            {/* Duration */}
            <p className="text-sm text-gray-500 mt-1">
              Sep 2025 – Jan 2026
            </p>

            {/* Responsibilities */}
            <ul className="mt-6 space-y-3 text-gray-600 list-disc list-inside">

              <li>
                Designed and developed secure REST APIs using Node.js and Express.js with JWT authentication.
              </li>

              <li>
                Built an AI-powered SEO brand mention tracking system using OpenAI and Google Search Console APIs.
              </li>

              <li>
                Integrated third-party services including OpenAI, Instabiz, and Google Search Console.
              </li>

              <li>
                Implemented server-side PDF report generation from structured datasets.
              </li>

              <li>
                Developed a WordPress plugin with login-based and payment-based access control.
              </li>

              <li className="flex items-center gap-2">
                Live Work Sample:
                <a
                  href="https://jobs.startupvisors.com/ai-career-tools/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:text-purple-600 font-medium flex items-center gap-1"
                >
                  AI Career Tools <FaExternalLinkAlt size={12} />
                </a>
              </li>

            </ul>

          </div>

        </div>

      </div>
    </section>
  )
}
