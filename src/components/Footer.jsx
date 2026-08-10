import { motion } from "framer-motion";

export default function Footer({ darkMode }) {
  const links = [
    { name: "Experience", id: "experience" },
    { name: "Drift", id: "drift" },
    { name: "Design", id: "design" },
    { name: "Performance", id: "performance" },
    { name: "Technology", id: "technology" },
    { name: "Gallery", id: "gallery" },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <footer
      className={`border-t transition-colors duration-700 ${
        darkMode
          ? "border-white/10 bg-[#030303] text-white"
          : "border-black/10 bg-[#e8e9eb] text-black"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">

        {/* Top */}

        <div className="flex flex-col justify-between gap-12 md:flex-row">

          {/* Brand */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold tracking-[0.3em]">
              BMW
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-7 opacity-50">
              An interactive BMW M4 digital showroom
              built around design, performance and technology.
            </p>
          </motion.div>

          {/* Navigation */}

          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] opacity-40">
              Explore
            </p>

            <div className="mt-5 grid grid-cols-2 gap-x-10 gap-y-4">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left text-sm opacity-60 transition hover:translate-x-1 hover:opacity-100"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}

        <div className="my-12 h-px bg-current opacity-10" />

        {/* Bottom */}

        <div className="flex flex-col justify-between gap-4 text-[10px] uppercase tracking-[0.2em] opacity-40 md:flex-row">
          <p>
            © 2026 BMW M4 Experience
          </p>

          <p>
            Built with React · Three.js · Tailwind CSS
          </p>
        </div>

      </div>
    </footer>
  );
}