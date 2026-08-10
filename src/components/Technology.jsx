import { motion } from "framer-motion";

export default function Technology({ darkMode }) {
  const technologies = [
    {
      number: "01",
      title: "Digital Cockpit",
      description:
        "A driver-focused digital environment brings essential information and controls into a connected experience.",
    },
    {
      number: "02",
      title: "Connected Drive",
      description:
        "Connected services keep the vehicle, driver and digital world working together.",
    },
    {
      number: "03",
      title: "Driver Assistance",
      description:
        "Intelligent assistance systems are designed to support the driver throughout the journey.",
    },
    {
      number: "04",
      title: "M Performance",
      description:
        "Performance-oriented systems work together to create a focused and responsive driving experience.",
    },
  ];

  return (
    <section
      id="technology"
      className={`relative overflow-hidden px-6 py-32 transition-colors duration-700 md:px-10 ${
        darkMode
          ? "bg-[#08090b] text-white"
          : "bg-[#dde0e3] text-[#111111]"
      }`}
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs uppercase tracking-[0.5em] opacity-40">
            Technology
          </p>

          <h2 className="mt-5 max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
            Intelligence meets performance.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 opacity-60 md:text-lg">
            Technology designed around the driver,
            connecting information, assistance and
            performance into one experience.
          </p>
        </motion.div>

        {/* Technology grid */}

        <div className="mt-20 grid gap-4 md:grid-cols-2">
          {technologies.map((technology, index) => (
            <motion.article
              key={technology.number}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
              }}
              className={`group relative min-h-[280px] overflow-hidden rounded-[2rem] border p-8 transition-all duration-500 md:p-10 ${
                darkMode
                  ? "border-white/10 bg-[#101216] hover:bg-[#15181d]"
                  : "border-black/10 bg-white/60 hover:bg-white"
              }`}
            >
              {/* Number */}

              <span className="text-xs tracking-[0.3em] opacity-35">
                {technology.number}
              </span>

              {/* Decorative circle */}

              <div
                className={`absolute -right-20 -top-20 h-48 w-48 rounded-full border transition-all duration-700 group-hover:scale-125 ${
                  darkMode
                    ? "border-white/5"
                    : "border-black/5"
                }`}
              />

              <div
                className={`absolute -right-10 -top-10 h-28 w-28 rounded-full border transition-all duration-700 group-hover:scale-125 ${
                  darkMode
                    ? "border-white/5"
                    : "border-black/5"
                }`}
              />

              {/* Content */}

              <div className="relative mt-20">
                <h3 className="text-2xl font-semibold md:text-3xl">
                  {technology.title}
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-7 opacity-55 md:text-base">
                  {technology.description}
                </p>
              </div>

              {/* Arrow */}

              <span className="absolute bottom-8 right-8 text-xl opacity-30 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100">
                →
              </span>
            </motion.article>
          ))}
        </div>

        {/* Bottom statement */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 border-t border-current/10 pt-12"
        >
          <p className="max-w-3xl text-2xl font-medium leading-relaxed opacity-80 md:text-4xl">
            Technology should disappear into the experience
            and leave you focused on the drive.
          </p>
        </motion.div>

      </div>
    </section>
  );
}