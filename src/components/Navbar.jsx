import { useState } from "react"
import { HiMenuAlt3, HiX } from "react-icons/hi"

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      {/* Glass background */}
      <div className="bg-white/80 backdrop-blur-lg border-b border-gray-200">

        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          {/* Logo */}
          <a
            href="#"
            className="text-xl md:text-2xl font-bold tracking-wide text-blue-600"
          >
            Sujitha<span className="text-gray-900">Neelam</span>
          </a>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
            {["About", "Skills", "Experience", "Projects", "Certifications", "Contact"].map(
              (item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="
                      relative pb-1
                      hover:text-blue-600 transition
                      after:content-['']
                      after:absolute after:left-0 after:-bottom-0.5
                      after:w-0 after:h-[2px] after:bg-blue-600
                      after:transition-all after:duration-300
                      hover:after:w-full
                    "
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl text-gray-800"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            {menuOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <ul className="flex flex-col items-center gap-6 py-6 text-gray-700 font-medium">

              {["About", "Skills", "Experience", "Projects", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      onClick={() => setMenuOpen(false)}
                      className="hover:text-blue-600 transition"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}

            </ul>
          </div>
        )}

      </div>
    </nav>
  )
}
