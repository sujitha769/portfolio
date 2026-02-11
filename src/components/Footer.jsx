export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8">

      <div className="max-w-6xl mx-auto px-6 text-center">

        <p className="text-sm">
          © {new Date().getFullYear()} Neelam Sujitha
        </p>

        <p className="text-sm mt-2 text-gray-500">
          Built with React & Tailwind CSS
        </p>

      </div>

    </footer>
  )
}
