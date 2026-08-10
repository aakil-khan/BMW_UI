import { motion } from "framer-motion";

export default function CTA({ darkMode }) {
  return (
    <section
      className={`relative overflow-hidden px-6 py-32 transition-colors duration-700 md:px-10 md:py-40 ${
        darkMode
          ? "bg-[#050505] text-white"
          : "bg-[#e8e9eb] text-[#111111]"
      }`}
    >
      {/* Background glow */}

      <div
        className={`pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] ${
          darkMode ? "bg-white/[0.04]" : "bg-black/[0.04]"
        }`}
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[10px] uppercase tracking-[0.5em] opacity-40 md:text-xs"
        >
          BMW M4
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl"
        >
          Built to move.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-7 max-w-2xl text-sm leading-7 opacity-60 md:text-base"
        >
          Discover the design, performance and technology
          behind the BMW M4.
        </motion.p>

        {/* CTA Button */}

        <motion.a
          href="#experience"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className={`mx-auto mt-10 inline-flex items-center gap-4 rounded-full px-7 py-4 text-xs font-medium uppercase tracking-[0.25em] transition-all duration-300 ${
            darkMode
              ? "bg-white text-black hover:bg-zinc-200"
              : "bg-black text-white hover:bg-zinc-800"
          }`}
        >
          Explore the M4

          <span className="text-base">↗</span>
        </motion.a>

        {/* Bottom line */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mx-auto mt-20 h-px w-full bg-current opacity-10"
        />

      </div>
    </section>
  );
}