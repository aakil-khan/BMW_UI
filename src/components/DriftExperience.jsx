import { motion } from "framer-motion";
import bmwCinematic from "../assets/images/bmw-m4-cinematic.png";

export default function DriftExperience({ darkMode }) {
  const stats = [
    {
      value: "473",
      unit: "HP",
      label: "Maximum Power",
    },
    {
      value: "3.4",
      unit: "SEC",
      label: "0–60 MPH",
    },
    {
      value: "155",
      unit: "MPH",
      label: "Top Speed",
    },
  ];

  return (
    <section
      id="drift"
      className={`relative overflow-hidden px-6 py-28 transition-colors duration-700 md:px-10 ${
        darkMode
          ? "bg-[#030303] text-white"
          : "bg-[#dfe1e3] text-[#111111]"
      }`}
    >
      {/* Heading */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-[10px] uppercase tracking-[0.5em] opacity-40 md:text-xs">
          M Experience
        </p>

        <h2 className="mt-5 max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
          Pure M emotion.
        </h2>

        <p className="mt-6 max-w-2xl text-sm leading-7 opacity-60 md:text-base">
          Precision engineering meets unmistakable BMW M
          performance. Every detail is designed around the
          pure driving experience.
        </p>
      </motion.div>

      {/* Cinematic BMW Image */}

      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1 }}
        className="group relative mt-14 overflow-hidden rounded-[2rem] border border-current/10"
      >
        <img
          src={bmwCinematic}
          alt="Cinematic BMW M4"
          className="h-[420px] w-full object-cover transition duration-1000 group-hover:scale-[1.02] md:h-[620px]"
        />

        {/* Cinematic overlay */}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />

        {/* Image content */}

        <div className="absolute bottom-8 left-8 text-white md:bottom-12 md:left-12">
          <p className="text-[10px] uppercase tracking-[0.4em] opacity-60">
            BMW M4
          </p>

          <h3 className="mt-3 text-3xl font-bold md:text-5xl">
            Born for the drive.
          </h3>
        </div>
      </motion.div>

      {/* Performance Stats */}

      <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-current/10 md:grid-cols-3">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
            }}
            className={`p-8 md:p-10 ${
              darkMode
                ? "bg-white/[0.03]"
                : "bg-black/[0.03]"
            }`}
          >
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold md:text-5xl">
                {stat.value}
              </span>

              <span className="text-xs font-semibold tracking-[0.2em] opacity-50">
                {stat.unit}
              </span>
            </div>

            <p className="mt-3 text-[10px] uppercase tracking-[0.3em] opacity-40">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Bottom statement */}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-10 flex flex-col justify-between gap-6 border-t border-current/10 pt-8 md:flex-row md:items-center"
      >
        <p className="max-w-2xl text-sm leading-7 opacity-50">
          Motion, precision and performance come together
          to create the unmistakable BMW M experience.
        </p>

        <span className="text-[10px] uppercase tracking-[0.4em] opacity-30">
          Feel the difference
        </span>
      </motion.div>
    </section>
  );
}