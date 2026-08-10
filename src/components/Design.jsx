import { motion } from "framer-motion";

export default function Design({ darkMode }) {
  const designPoints = [
    {
      number: "01",
      title: "Sculpted Form",
      text: "Bold proportions and flowing surfaces create a powerful visual presence.",
    },
    {
      number: "02",
      title: "Aerodynamic Focus",
      text: "Every contour is shaped to complement the performance-driven character of the M4.",
    },
    {
      number: "03",
      title: "Signature Detail",
      text: "Distinctive lighting, aggressive geometry and refined details define its identity.",
    },
  ];

  return (
    <section
      id="design"
      className={`relative overflow-hidden px-6 py-32 transition-colors duration-700 md:px-10 ${
        darkMode
          ? "bg-[#08090b]"
          : "bg-[#dde0e3]"
      }`}
    >
      {/* Heading */}

      <motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.25 }}
  transition={{ duration: 0.8 }}
>
        <p className="text-xs uppercase tracking-[0.5em] opacity-50">
          Design
        </p>

        <h2 className="mt-5 max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
          Sculpted for motion.
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-8 opacity-60 md:text-lg">
          Every line, surface and proportion of the BMW M4
          is designed to create a commanding presence on
          the road.
        </p>
      </motion.div>

      {/* Design feature grid */}

      <div className="mx-auto mt-20 grid max-w-7xl gap-5 md:grid-cols-3">
        {designPoints.map((item, index) => (
          <motion.div
            key={item.number}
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
              delay: index * 0.15,
            }}
            className={`group min-h-[260px] rounded-3xl border p-8 transition-all duration-500 hover:-translate-y-2 ${
              darkMode
                ? "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                : "border-black/10 bg-white/50 hover:bg-white/80"
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="text-xs tracking-[0.3em] opacity-40">
                {item.number}
              </span>

              <span className="text-xl opacity-30 transition group-hover:opacity-100">
                ↗
              </span>
            </div>

            <h3 className="mt-16 text-2xl font-semibold">
              {item.title}
            </h3>

            <p className="mt-4 text-sm leading-7 opacity-55">
              {item.text}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Bottom statement */}

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.9,
        }}
        className="mx-auto mt-24 max-w-7xl"
      >
        <div
          className={`rounded-[2rem] border p-10 md:p-16 ${
            darkMode
              ? "border-white/10 bg-white/[0.02]"
              : "border-black/10 bg-black/[0.03]"
          }`}
        >
          <p className="text-xs uppercase tracking-[0.4em] opacity-40">
            The M Philosophy
          </p>

          <h3 className="mt-6 max-w-4xl text-3xl font-semibold leading-tight md:text-5xl">
            Performance doesn't just move the car.
            It shapes every detail.
          </h3>
        </div>
      </motion.div>
    </section>
  );
}