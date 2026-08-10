import { useState } from "react";

export default function Navbar({ darkMode, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Experience", id: "experience" },
    { name: "Drift", id: "drift" },
    { name: "Design", id: "design" },
    { name: "Performance", id: "performance" },
    { name: "Technology", id: "technology" },
    { name: "Gallery", id: "gallery" },
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setMenuOpen(false);
  };

  return (
    <nav
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-700 ${
        darkMode
          ? "border-white/10 bg-black/80 text-white"
          : "border-black/10 bg-[#e8e9eb]/80 text-black"
      }`}
    >
      {/* Main Navbar */}

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 md:px-10">

        {/* Logo */}

        <button
          onClick={scrollToTop}
          aria-label="Go to homepage"
          className="text-xl font-bold tracking-[0.35em] transition-opacity hover:opacity-70 sm:text-2xl"
        >
          BMW
        </button>

        {/* Desktop Navigation */}

        <div className="hidden items-center gap-6 lg:gap-8 md:flex">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-[10px] uppercase tracking-[0.18em] opacity-60 transition hover:opacity-100 lg:text-xs"
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Right Controls */}

        <div className="flex items-center gap-2 sm:gap-3">

          {/* Theme Button */}

          <button
            onClick={toggleTheme}
            aria-label={
              darkMode
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-current/20 text-sm transition hover:scale-105 sm:h-10 sm:w-10"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* Mobile Menu Button */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-current/20 text-sm transition hover:scale-105 md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}

      <div
        className={`grid transition-[grid-template-rows] duration-300 md:hidden ${
          menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`border-t px-5 py-5 sm:px-6 ${
              darkMode
                ? "border-white/10 bg-black"
                : "border-black/10 bg-[#e8e9eb]"
            }`}
          >
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="rounded-xl px-3 py-3 text-left text-xs uppercase tracking-[0.2em] opacity-60 transition hover:bg-current/5 hover:opacity-100"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}