import { motion } from "framer-motion";

export default function Performance({ darkMode }) {
  const specs = [
    {
      value: "3.5",
      unit: "s",
      label: "0–100 KM/H",
    },
    {
      value: "530",
      unit: "HP",
      label: "MAX POWER",
    },
    {
      value: "650",
      unit: "NM",
      label: "MAX TORQUE",
    },
    {
      value: "250",
      unit: "KM/H",
      label: "TOP SPEED",
    },
  ];

  return (
    <section
      id="performance"
      className={`relative overflow-hidden px-6 py-32 transition-colors duration-700 md:px-10 ${
        darkMode
          ? "bg-[#050505] text-white"
          : "bg-[#e8e9eb] text-[#111111]"
      }`}
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs uppercase tracking-[0.5em] opacity-40">
            Performance
          </p>

          <h2 className="mt-5 max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
            Built to move.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 opacity-60 md:text-lg">
            The BMW M4 Competition combines high-performance
            engineering with everyday usability.
          </p>
        </motion.div>

        {/* Performance Numbers */}

        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-current/10 md:grid-cols-4">
          {specs.map((spec, index) => (
            <motion.div
              key={spec.label}
              initial={{
                opacity: 0,
                y: 40,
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
                duration: 0.6,
                delay: index * 0.1,
              }}
              className={`min-h-[220px] p-7 md:min-h-[280px] md:p-10 ${
                darkMode
                  ? "bg-white/[0.025] hover:bg-white/[0.06]"
                  : "bg-white/50 hover:bg-white/80"
              } transition-colors duration-300`}
            >
              <p className="text-xs uppercase tracking-[0.3em] opacity-40">
                {spec.label}
              </p>

              <div className="mt-16 flex items-baseline">
                <span className="text-5xl font-semibold tracking-tight md:text-7xl">
                  {spec.value}
                </span>

                <span className="ml-2 text-sm font-medium opacity-50">
                  {spec.unit}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Engineering statement */}

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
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
            duration: 0.8,
          }}
          className="mt-20 grid gap-8 md:grid-cols-2"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.4em] opacity-40">
              Powertrain
            </p>

            <h3 className="mt-5 text-3xl font-semibold md:text-4xl">
              M TwinPower Turbo
              <br />
              inline 6-cylinder.
            </h3>
          </div>

          <div className="flex items-end">
            <p className="max-w-xl text-sm leading-8 opacity-60 md:text-base">
              A high-performance petrol engine delivers
              390 kW (530 hp) and 650 Nm of torque in the
              M4 Competition Coupé with M xDrive.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}