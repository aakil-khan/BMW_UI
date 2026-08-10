import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-80px)] items-center justify-center overflow-hidden">
      
      <div className="relative z-10 px-6 text-center">

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-6 text-xs uppercase tracking-[0.5em] opacity-50 md:text-sm"
        >
          The Ultimate Driving Machine
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.15,
          }}
          className="text-6xl font-bold tracking-tight md:text-8xl"
        >
          BMW M4
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{
            duration: 1,
            delay: 0.8,
          }}
          className="mx-auto mt-6 max-w-lg text-base md:text-lg"
        >
          Precision engineered for those who
          demand more from every drive.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1,
            delay: 1.4,
          }}
          className="mt-20"
        >
          <p className="text-[10px] uppercase tracking-[0.5em] opacity-40">
            Scroll to explore
          </p>

          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mx-auto mt-5 h-12 w-px bg-current opacity-40"
          />
        </motion.div>

      </div>
    </section>
  );
}