export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-8">
      <div className="max-w-5xl mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-14 text-xs text-gray-500">
          <div>
            &copy; {new Date().getFullYear()} Zurich Day Planner
          </div>
          <a
            href="https://jkrokos.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-700"
          >
            Built by JKrokos.dev
          </a>
        </div>
      </div>
    </footer>
  );
}
